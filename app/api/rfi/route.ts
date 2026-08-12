import { NextRequest, NextResponse } from "next/server"
import ExcelJS from "exceljs"
import { uploadToBlobStorage } from "@/lib/blob-upload"
import { detectSuspiciousEmail, runSpamChecks, verifyRecaptchaStrict } from "@/lib/spam-detection"

export const runtime = "nodejs"

// Optional webhook to forward submissions (set in project env vars)
const RFI_WEBHOOK_URL = process.env.RFI_WEBHOOK_URL

// Debug: Check if Blob token is available
console.log('[RFI API] BLOB_READ_WRITE_TOKEN available:', !!process.env.BLOB_READ_WRITE_TOKEN)
if (!process.env.BLOB_READ_WRITE_TOKEN) {
  console.warn('[RFI API] ⚠️ BLOB_READ_WRITE_TOKEN is NOT set! File uploads will fail.')
}

type RfiData = Record<string, any>

const BRAND = "FF1E3A8A" // primary blue
const LIGHT = "FFEFF4FF" // light blue tint
const HEADER = "FFF59E0B" // accent amber

export async function POST(request: NextRequest) {
  try {
    // Handle FormData (files) or JSON (direct calls)
    let data: RfiData = {}
    let files: File[] = []

    const contentType = request.headers.get('content-type') || ''
    console.log('[RFI API] Received POST request with content-type:', contentType)
    
    if (contentType.includes('application/json')) {
      data = await request.json()
      console.log('[RFI API] Processing JSON request')
    } else if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData()
      console.log('[RFI API] Processing FormData request')
      
      // Extract JSON data
      const jsonStr = formData.get('json') as string
      if (jsonStr) {
        data = JSON.parse(jsonStr)
      }
      
      // Extract files
      let fileIndex = 0
      while (true) {
        const file = formData.get(`file_${fileIndex}`) as File | null
        if (!file) break
        files.push(file)
        console.log(`[RFI API] Found file at index ${fileIndex}:`, file.name, `(${file.size} bytes, type: ${file.type})`)
        fileIndex++
      }
    }

    console.log('[RFI API] Received', files.length, 'files, Form data has', Object.keys(data).length, 'fields')

    const recaptchaResult = await verifyRecaptchaStrict(
      String(data.recaptchaToken || ''),
      process.env.RECAPTCHA_SECRET_KEY || '',
      'rfi_form',
      ['palletshuttle.com', 'www.palletshuttle.com'],
    )
    if (!recaptchaResult.isSpam && recaptchaResult.reason) {
      console.log('[RFI API] reCAPTCHA fallback:', recaptchaResult.reason, '- relying on other spam signals')
    }
    const spamResult = await runSpamChecks({
      textFields: Object.fromEntries(
        Object.entries(data)
          .filter(([key, value]) => typeof value === 'string' && value.trim() && !['recaptchaToken', 'website', 'faxNumber'].includes(key))
          .map(([key, value]) => [key, String(value)])
      ),
      email: String(data.email || ''),
      honeypotFields: { website: String(data.website || ''), faxNumber: String(data.faxNumber || '') },
      formLoadTimestamp: Number(data.formLoadTimestamp) || undefined,
    })
    const suspiciousEmail = detectSuspiciousEmail(String(data.email || ''))
    const numericFields = ['palletLocationsExisting', 'palletLocationsDesired', 'minClearHeight', 'maxClearHeight', 'avgPalletsPerSku', 'highMovers', 'lowMovers', 'numSkus', 'minPalletsPerSku', 'percentHighMovers', 'percentManualPicked', 'percentManualPalletized', 'percentAutoPalletized']
    const malformedNumeric = numericFields.some((key) => data[key] && !/^[-+]?\d+(\.\d+)?$/.test(String(data[key]).trim()))

    if (recaptchaResult.isSpam || spamResult.isSpam || suspiciousEmail.isSpam || malformedNumeric) {
      const reason = recaptchaResult.reason || spamResult.reason || suspiciousEmail.reason || (malformedNumeric ? 'Malformed numeric field' : 'Suspicious RFI submission')
      console.log('[RFI API] Spam submission blocked:', reason)
      return NextResponse.json({
        error: 'Your submission was flagged as potential spam. Please contact us directly if you need assistance.',
        details: process.env.NODE_ENV === 'development' ? reason : undefined,
      }, { status: 403 })
    }

    // Upload files to Blob Storage
    let attachmentUrls: Array<{ url: string; filename: string }> = []
    const blobToken = process.env.BLOB_READ_WRITE_TOKEN
    console.log('[RFI API] BLOB_READ_WRITE_TOKEN present:', !!blobToken, '| Files to upload:', files.length)
    
    if (files.length > 0) {
      console.log('[RFI API] Starting file uploads for', files.length, 'files')
      for (const file of files) {
        try {
          const buffer = await file.arrayBuffer()
          console.log('[RFI API] Uploading file:', file.name, '| Size:', buffer.byteLength, '| Type:', file.type || 'unknown')
          
          const result = await uploadToBlobStorage(
            buffer,
            file.name,
            file.type || 'application/octet-stream'
          )
          
          attachmentUrls.push({
            url: result.url,
            filename: result.filename,
          })
          console.log('[RFI API] File uploaded OK:', result.url)
        } catch (err) {
          console.error('[RFI API] UPLOAD FAILED for', file.name, '-', String(err))
        }
      }
      console.log('[RFI API] Upload complete:', attachmentUrls.length, '/', files.length, 'succeeded')
      console.log('[RFI API] Attachment URLs:', JSON.stringify(attachmentUrls))
    }

    data.attachmentNames = files.map((f) => f.name).join(", ")
    data.attachmentUrls = attachmentUrls

    const workbook = new ExcelJS.Workbook()
    workbook.creator = "Pallet Shuttle Automation, LLC"
    workbook.created = new Date()

    const ws = workbook.addWorksheet("RFI", {
      properties: { defaultColWidth: 22 },
      pageSetup: { fitToPage: true, fitToWidth: 1, orientation: "portrait" },
    })

    ws.columns = [
      { width: 34 },
      { width: 28 },
      { width: 22 },
      { width: 22 },
      { width: 22 },
      { width: 16 },
    ]

    // ---- Title ----
    const titleRow = ws.addRow(["REQUEST FOR INFORMATION"])
    ws.mergeCells(`A${titleRow.number}:F${titleRow.number}`)
    titleRow.height = 28
    titleRow.font = { name: "Arial", size: 16, bold: true, color: { argb: "FFFFFFFF" } }
    titleRow.alignment = { vertical: "middle", horizontal: "center" }
    titleRow.eachCell((c) => (c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: BRAND } }))

    const subRow = ws.addRow(["Pallet Shuttle Automation, LLC  •  695 Shady Lane, Pulaski, TN 38478  •  (800) 346-5088"])
    ws.mergeCells(`A${subRow.number}:F${subRow.number}`)
    subRow.font = { name: "Arial", size: 9, italic: true, color: { argb: "FF555555" } }
    subRow.alignment = { horizontal: "center" }
    if (data.submittedAt) {
      const tsRow = ws.addRow([`Submitted: ${new Date(data.submittedAt).toLocaleString("en-US")}`])
      ws.mergeCells(`A${tsRow.number}:F${tsRow.number}`)
      tsRow.font = { name: "Arial", size: 9, color: { argb: "FF888888" } }
      tsRow.alignment = { horizontal: "center" }
    }
    ws.addRow([])

    // ---- helpers ----
    const sectionHeader = (text: string) => {
      const r = ws.addRow([text])
      ws.mergeCells(`A${r.number}:F${r.number}`)
      r.height = 22
      r.font = { name: "Arial", size: 12, bold: true, color: { argb: "FFFFFFFF" } }
      r.alignment = { vertical: "middle", horizontal: "left", indent: 1 }
      r.eachCell((c) => (c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: HEADER } }))
    }

    const field = (label: string, value: any) => {
      const r = ws.addRow([label, value ?? ""])
      ws.mergeCells(`B${r.number}:F${r.number}`)
      r.getCell(1).font = { name: "Arial", size: 10, bold: true }
      r.getCell(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: LIGHT } }
      r.getCell(1).alignment = { vertical: "top", wrapText: true }
      r.getCell(2).font = { name: "Arial", size: 10 }
      r.getCell(2).alignment = { vertical: "top", wrapText: true }
      for (let i = 1; i <= 6; i++) {
        r.getCell(i).border = {
          top: { style: "thin", color: { argb: "FFDDDDDD" } },
          bottom: { style: "thin", color: { argb: "FFDDDDDD" } },
          left: { style: "thin", color: { argb: "FFDDDDDD" } },
          right: { style: "thin", color: { argb: "FFDDDDDD" } },
        }
      }
    }

    const tableHeader = (cells: string[]) => {
      const r = ws.addRow(cells)
      r.font = { name: "Arial", size: 10, bold: true, color: { argb: "FFFFFFFF" } }
      r.alignment = { horizontal: "center", vertical: "middle", wrapText: true }
      r.eachCell((c) => {
        c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: BRAND } }
        c.border = {
          top: { style: "thin" },
          bottom: { style: "thin" },
          left: { style: "thin" },
          right: { style: "thin" },
        }
      })
    }

    const tableRow = (cells: any[]) => {
      const r = ws.addRow(cells.map((c) => c ?? ""))
      r.font = { name: "Arial", size: 10 }
      r.alignment = { horizontal: "center", vertical: "middle" }
      r.getCell(1).alignment = { horizontal: "left", vertical: "middle" }
      r.getCell(1).font = { name: "Arial", size: 10, bold: true }
      r.eachCell({ includeEmpty: true }, (c) => {
        c.border = {
          top: { style: "thin", color: { argb: "FFDDDDDD" } },
          bottom: { style: "thin", color: { argb: "FFDDDDDD" } },
          left: { style: "thin", color: { argb: "FFDDDDDD" } },
          right: { style: "thin", color: { argb: "FFDDDDDD" } },
        }
      })
    }

    const spacer = () => ws.addRow([])

    // ---- Contact Information ----
    sectionHeader("CONTACT INFORMATION")
    field("Respondent Type", data.respondentType)
    field("Main Contact Name", data.contactName)
    field("Title", data.title)
    field("Company Name", data.companyName)
    field("Business Phone #", data.businessPhone)
    field("Cell No.", data.cellPhone)
    field("Street Address", data.streetAddress)
    field("City", data.city)
    field("State / Country", data.stateCountry)
    field("ZIP Code", data.zipCode)
    field("E-Mail", data.email)
    field("Project Goals", data.projectGoals)
    spacer()

    // ---- Storage / Building Information ----
    sectionHeader("STORAGE & BUILDING INFORMATION")
    field("Pallet Locations — Existing", data.palletLocationsExisting)
    field("Pallet Locations — Desired", data.palletLocationsDesired)
    field("Existing Warehouse", data.existingWarehouse)
    field("System To Be Installed In", data.installLocation)
    field("Environment", data.environment)
    field("Temperature Range", data.temperatureRange)
    field("Storage Space Available for Installation?", data.spaceAvailable)
    field("How Much Space", data.spaceAmount)
    field("Minimum Clear Height (ft)", data.minClearHeight)
    field("Maximum Clear Height (ft)", data.maxClearHeight)
    field("Hard Copy Drawing Available?", data.hardCopyDrawing)
    field("AutoCAD Copy Available?", data.autoCadCopy)
    field("Installation Equipment Access (trucks/cranes/staging)", data.installAccess)
    field("Needs or Other Issues", data.otherIssues)
    field("Union Installation Labor Required?", data.unionLabor)
    spacer()

    // ---- Product Information ----
    sectionHeader("PRODUCT INFORMATION — DURING PEAK OPERATION")
    field("Special Rotation Rules (FIFO/LIFO)", data.rotationRules)
    field("Seasonal Peak Inventory — From", data.peakFrom)
    field("Seasonal Peak Inventory — To", data.peakTo)
    field("Avg # of Pallets / SKU", data.avgPalletsPerSku)
    field("High Movers", data.highMovers)
    field("Low Movers", data.lowMovers)
    field("Number of SKUs Stored", data.numSkus)
    field("Minimum Pallets Produced / SKU", data.minPalletsPerSku)
    field("Estimated % High Movers (of total SKUs)", data.percentHighMovers)
    field("Unit Load Type / Description", data.unitLoadType)
    field("Unit Load Wrapping", data.unitLoadWrapping)
    field("Pallet Type", data.palletType)
    field("% Manually Picked / Mixed Pallets", data.percentManualPicked)
    field("% Manually Palletized", data.percentManualPalletized)
    field("% Automatic Palletized", data.percentAutoPalletized)
    spacer()

    // ---- Unit Load Dimensions ----
    sectionHeader("UNIT LOAD DIMENSIONS")
    tableHeader(["", "Length", "Width", "Height", "Weight", "% / Type"])
    const dims: Array<[string, string]> = [
      ["Heaviest Pallet", "heaviest"],
      ["Lightest Pallet", "lightest"],
      ["Average Pallet", "average"],
      ["Pallet 1", "pallet1"],
      ["Pallet 2", "pallet2"],
      ["Pallet 3", "pallet3"],
      ["Pallet 4", "pallet4"],
      ["Pallet 5", "pallet5"],
    ]
    for (const [label, key] of dims) {
      tableRow([
        label,
        data[`${key}Length`],
        data[`${key}Width`],
        data[`${key}Height`],
        data[`${key}Weight`],
        data[`${key}Type`],
      ])
    }
    spacer()

    // ---- WMS / ERP ----
    sectionHeader("WMS / ERP")
    field("Software Type / Functionality", data.wmsSoftware)
    field("Software Interface Requirements", data.softwareInterface)
    spacer()

    // ---- Description of Operation ----
    sectionHeader("DESCRIPTION OF OPERATION & RATES")
    field("Brief Description of Operation", data.operationDescription)
    spacer()

    // ---- Operational Information ----
    sectionHeader("OPERATIONAL INFORMATION — PEAK THROUGHPUT & MOVE TIME BY AREA")
    tableHeader(["Area", "Scheduling (hrs/day)", "Peak Pallets/hr", "Pallets per Day", "", ""])
    tableRow([
      "Production",
      data.productionHrs,
      data.productionPeak,
      data.productionPerDay,
      "",
      "",
    ])
    tableRow(["Shipping", data.shippingHrs, data.shippingPeak, data.shippingPerDay, "", ""])
    tableRow([
      "Receiving (other than production)",
      data.receivingHrs,
      data.receivingPeak,
      data.receivingPerDay,
      "",
      "",
    ])
    spacer()
    field("Movement Data Notes", data.movementNotes)
    spacer()

    // ---- Attached Files ----
    sectionHeader("ATTACHED PROJECT FILES")
    field("Files", data.attachmentNames || "No files attached")
    
    // Add file URLs to the Excel if files were uploaded
    if (attachmentUrls && attachmentUrls.length > 0) {
      spacer()
      sectionHeader("FILE DOWNLOAD LINKS")
      attachmentUrls.forEach((file: any) => {
        field(file.filename, file.url)
      })
    }

    const buffer = await workbook.xlsx.writeBuffer()

    // Upload Excel file to Vercel Blob
    let excelFileUrl = ""
    try {
      const company = (data.companyName || "RFI").toString().replace(/[^a-z0-9]/gi, "-").slice(0, 40)
      const dateStr = new Date().toISOString().slice(0, 10)
      const fileName = `RFI-${company}-${dateStr}.xlsx`

      console.log('[RFI API] Uploading Excel file to Blob:', fileName, 'Size:', buffer.byteLength)

      const uploadResult = await uploadToBlobStorage(
        buffer,
        fileName,
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      )
      excelFileUrl = uploadResult.url
      console.log("[RFI API] Excel file uploaded successfully to Blob:", excelFileUrl)
    } catch (err) {
      console.error("[RFI API] Failed to upload Excel to Blob:", err)
      // Continue anyway - we'll still download the file
    }

    // Optional: forward to webhook with file URLs (fire-and-forget)
    if (RFI_WEBHOOK_URL) {
      try {
        // Format attachment URLs for Power Automate - include both formats
        const attachmentUrlStrings = attachmentUrls.map((item: any) => item.url)
        const attachmentFilenames = attachmentUrls.map((item: any) => item.filename)
        
        const webhookData = {
          ...data,
          formType: "RFI",
          excelFileUrl: excelFileUrl,
          // Send URLs as simple array of strings for Power Automate
          fileUrls: attachmentUrlStrings,
          fileNames: attachmentFilenames,
          // Also include the full objects for compatibility
          attachmentUrls: attachmentUrls,
          filesCount: attachmentUrlStrings.length,
          submissionTimestamp: new Date().toISOString(),
        }
        console.log('[RFI API] Webhook Data Summary:')
        console.log('  - Excel File URL:', excelFileUrl ? '✅ Present' : '❌ Missing')
        console.log('  - Total Files:', attachmentUrlStrings.length)
        console.log('  - File URLs:', attachmentUrlStrings)
        console.log('  - File Names:', attachmentFilenames)
        console.log('[RFI API] Sending webhook payload...')
        
        const webhookResponse = await fetch(RFI_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(webhookData),
        })
        
        if (webhookResponse.ok) {
          console.log("[RFI API] ✅ Webhook sent successfully")
        } else {
          console.error("[RFI API] ❌ Webhook returned error status:", webhookResponse.status)
        }
      } catch (err) {
        console.error("[RFI API] ❌ Webhook forward failed:", String(err))
      }
    } else {
      console.log('[RFI API] No RFI_WEBHOOK_URL configured - webhook not sent')
    }

    const company = (data.companyName || "RFI").toString().replace(/[^a-z0-9]/gi, "-").slice(0, 40)
    const dateStr = new Date().toISOString().slice(0, 10)
    const fileName = `RFI-${company}-${dateStr}.xlsx`

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="${fileName}"`,
      },
    })
  } catch (error) {
    console.error("[RFI] Error generating Excel:", error)
    return NextResponse.json({ error: "Failed to generate RFI Excel file." }, { status: 500 })
  }
}
