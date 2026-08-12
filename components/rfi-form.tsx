"use client"

import { FormEvent, useEffect, useRef, useState } from "react"
import { useGoogleReCaptcha } from "react-google-recaptcha-v3"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, FileSpreadsheet, UploadCloud, FileText, X } from "lucide-react"
import { trackLead } from "@/lib/gtag"

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/* ---------- small presentational helpers ---------- */

function SectionCard({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <Card className="border-border">
      <CardHeader className="border-b border-border bg-muted/40">
        <CardTitle className="text-lg sm:text-xl text-foreground">{title}</CardTitle>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </CardHeader>
      <CardContent className="pt-6">{children}</CardContent>
    </Card>
  )
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  className,
  maxLength,
  numeric,
  inputClassName,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  required?: boolean
  className?: string
  maxLength?: number
  numeric?: boolean
  inputClassName?: string
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="block text-sm font-medium text-foreground mb-1.5">
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      <Input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        className={inputClassName}
        inputMode={numeric ? "numeric" : undefined}
        pattern={numeric ? "[0-9]*" : undefined}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault()
          }
          if (numeric && isNaN(parseInt(e.key)) && !["Backspace", "Tab", "ArrowLeft", "ArrowRight", "Delete"].includes(e.key)) {
            e.preventDefault()
          }
        }}
        onInput={
          numeric
            ? (e) => {
                const target = e.currentTarget
                target.value = target.value.replace(/[^0-9]/g, "")
              }
            : undefined
        }
      />
    </div>
  )
}

function TextField({
  label,
  name,
  placeholder,
  rows = 4,
}: {
  label: string
  name: string
  placeholder?: string
  rows?: number
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-foreground mb-1.5">
        {label}
      </label>
      <Textarea 
        id={name} 
        name={name} 
        placeholder={placeholder} 
        rows={rows}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
          }
        }}
      />
    </div>
  )
}

function RadioGroup({
  label,
  name,
  options,
}: {
  label: string
  name: string
  options: { label: string; value: string }[]
}) {
  return (
    <div>
      <span className="block text-sm font-medium text-foreground mb-1.5">{label}</span>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
        {options.map((opt) => (
          <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name={name}
              value={opt.value}
              className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-offset-0"
            />
            <span className="text-sm text-foreground">{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

/* Unit-load dimension row */
function DimRow({ label, prefix }: { label: string; prefix: string }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-6 gap-2 items-center">
      <span className="text-sm font-medium text-foreground col-span-2 md:col-span-1">{label}</span>
      <Input name={`${prefix}Length`} placeholder="Length" aria-label={`${label} length`} />
      <Input name={`${prefix}Width`} placeholder="Width" aria-label={`${label} width`} />
      <Input name={`${prefix}Height`} placeholder="Height" aria-label={`${label} height`} />
      <Input name={`${prefix}Weight`} placeholder="Weight" aria-label={`${label} weight`} />
      <Input name={`${prefix}Type`} placeholder="% / Type" aria-label={`${label} type`} />
    </div>
  )
}

/* Throughput row */
function ThroughputRow({ label, prefix }: { label: string; prefix: string }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-2 items-center">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <Input name={`${prefix}Hrs`} placeholder="hrs/day" aria-label={`${label} hours per day`} />
      <Input name={`${prefix}Peak`} placeholder="Peak pallets/hr" aria-label={`${label} peak pallets per hour`} />
      <Input name={`${prefix}PerDay`} placeholder="Pallets/day" aria-label={`${label} pallets per day`} />
    </div>
  )
}

/* ---------- main form ---------- */

export function RfiForm() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [files, setFiles] = useState<File[]>([])
  const [formLoadTimestamp, setFormLoadTimestamp] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { executeRecaptcha } = useGoogleReCaptcha()

  useEffect(() => {
    setFormLoadTimestamp(Date.now())
  }, [])

  const addFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return
    setFiles((prev) => [...prev, ...Array.from(fileList)])
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      if (!executeRecaptcha) {
        throw new Error('Spam protection is still loading. Please wait a moment and try again.')
      }

      const formData = new FormData(e.currentTarget)
      const recaptchaToken = await executeRecaptcha("rfi_form")
      if (!recaptchaToken) {
        throw new Error('Spam protection could not verify this submission. Please refresh the page and try again.')
      }
      const data: Record<string, any> = {}
      formData.forEach((value, key) => {
        const str = value.toString()
        data[key] = data[key] ? `${data[key]}, ${str}` : str
      })
      data.submittedAt = new Date().toISOString()
      data.formLoadTimestamp = formLoadTimestamp
      data.recaptchaToken = recaptchaToken

      // Add files to FormData for the API to handle
      const submitFormData = new FormData()
      submitFormData.append('json', JSON.stringify(data))
      
      // Add file objects to FormData
      for (let i = 0; i < files.length; i++) {
        submitFormData.append(`file_${i}`, files[i])
      }

      console.log('[v0] Submitting RFI with', files.length, 'files')
      if (files.length > 0) {
        files.forEach((f, i) => {
          console.log(`[v0] File ${i + 1}: ${f.name} (${f.size} bytes, ${f.type})`)
        })
      }

      const response = await fetch('/api/rfi', {
        method: 'POST',
        body: submitFormData,
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.details || errorData.error || 'Failed to submit form')
      }

      // Download the returned Excel file
      const blob = await response.blob()
      const disposition = response.headers.get('Content-Disposition') || ''
      const match = disposition.match(/filename="(.+)"/)
      const fileName = match ? match[1] : 'RFI.xlsx'

      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = fileName
      document.body.appendChild(a)
      a.click()
      a.remove()
      window.URL.revokeObjectURL(url)

      trackLead("rfi_form", { file_count: files.length })
      setFiles([])
      router.push('/thank-you')
    } catch (err) {
      console.error('[v0] RFI submission error:', err)
      setError(
        err instanceof Error
          ? err.message
          : 'There was an error submitting your information. Please try again or contact us directly.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-5xl mx-auto space-y-8">
      <div className="absolute left-[-9999px]" aria-hidden="true" tabIndex={-1}>
        <label htmlFor="rfi-website">Website (leave blank)</label>
        <input id="rfi-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        <label htmlFor="rfi-faxNumber">Fax Number (leave blank)</label>
        <input id="rfi-faxNumber" name="faxNumber" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {error && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-destructive text-sm">
          {error}
        </div>
      )}

      {/* Contact and Project Information */}
      <SectionCard title="Contact and Project Information">
        <div className="mb-5">
          <span className="block text-sm font-medium text-foreground mb-2">I am a... (select all that apply)</span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {["End User", "Dealer", "Consultant", "Industrial Broker"].map((option) => (
              <label
                key={option}
                className="flex items-center gap-2.5 rounded-lg border border-border bg-background px-3 py-2.5 cursor-pointer hover:border-primary/50 transition-colors"
              >
                <input
                  type="checkbox"
                  name="respondentType"
                  value={option}
                  className="h-4 w-4 rounded border-border text-primary accent-primary"
                />
                <span className="text-sm text-foreground">{option}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Main Contact Name" name="contactName" required />
          <Field label="Title" name="title" />
          <Field label="Company Name" name="companyName" required />
          <Field label="Business Phone #" name="businessPhone" type="tel" required />
          <Field label="Cell No." name="cellPhone" type="tel" />
          <Field label="E-Mail" name="email" type="email" required />
          <Field label="Street Address" name="streetAddress" className="md:col-span-2" />
          <Field label="City" name="city" required />
          <div className="grid grid-cols-2 gap-4">
            <Field label="State / Country" name="stateCountry" required />
            <Field label="ZIP Code" name="zipCode" required />
          </div>
        </div>
        <div className="mt-5">
          <label htmlFor="projectGoals" className="block text-sm font-medium text-foreground mb-1.5">
            Project Goals
          </label>
          <p className="text-sm text-muted-foreground mb-2">Briefly describe the goals for your project.</p>
          <Textarea
            id="projectGoals"
            name="projectGoals"
            rows={4}
            placeholder="Tell us what you're trying to achieve..."
          />
        </div>
      </SectionCard>

      {/* Storage & Building */}
      <SectionCard
        title="Storage & Building Information"
        description="Please give us as much information as you can."
      >
        <div className="space-y-5">
          <div className="space-y-4">
            <Field
              label="Pallet Locations — Existing"
              name="palletLocationsExisting"
              maxLength={9}
              numeric
              inputClassName="max-w-[160px]"
            />
            <Field
              label="Pallet Locations — Desired"
              name="palletLocationsDesired"
              maxLength={9}
              numeric
              inputClassName="max-w-[160px]"
            />
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <RadioGroup
              label="Existing Warehouse"
              name="existingWarehouse"
              options={[
                { label: "Automatic", value: "Automatic" },
                { label: "Manual", value: "Manual" },
              ]}
            />
            <RadioGroup
              label="System to be Installed In"
              name="installLocation"
              options={[
                { label: "Existing Building", value: "Existing Building" },
                { label: "Brown Field", value: "Brown Field" },
                { label: "Green Field", value: "Green Field" },
              ]}
            />
            <RadioGroup
              label="Environment"
              name="environment"
              options={[
                { label: "Freezer", value: "Freezer" },
                { label: "Refrigerated", value: "Refrigerated" },
                { label: "Ambient", value: "Ambient" },
              ]}
            />
            <Field label="Temperature Range" name="temperatureRange" placeholder="e.g. -10°F to 35°F" />
            <RadioGroup
              label="Storage Space Available for Installation?"
              name="spaceAvailable"
              options={[
                { label: "Yes", value: "Yes" },
                { label: "No", value: "No" },
              ]}
            />
            <Field label="How Much Space" name="spaceAmount" placeholder="e.g. This is a new building" />
            <Field label="Minimum Clear Height (ft)" name="minClearHeight" />
            <Field label="Maximum Clear Height (ft)" name="maxClearHeight" />
            <RadioGroup
              label="Hard Copy Drawing Available?"
              name="hardCopyDrawing"
              options={[
                { label: "Yes", value: "Yes" },
                { label: "No", value: "No" },
              ]}
            />
            <RadioGroup
              label="AutoCAD Copy Available?"
              name="autoCadCopy"
              options={[
                { label: "Yes", value: "Yes" },
                { label: "No", value: "No" },
              ]}
            />
          </div>
          <TextField
            label="Describe Installation Equipment Access (trucks / cranes / staging)"
            name="installAccess"
          />
          <TextField label="Describe Needs or Other Issues" name="otherIssues" />
          <RadioGroup
            label="Union Installation Labor Required?"
            name="unionLabor"
            options={[
              { label: "Yes", value: "Yes" },
              { label: "No", value: "No" },
            ]}
          />
        </div>
      </SectionCard>

      {/* Product Information */}
      <SectionCard
        title="Product Information — During Peak Operation"
        description="Please give us as much information as you can."
      >
        <div className="space-y-5">
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Special Rotation Rules (FIFO / LIFO)" name="rotationRules" />
            <div className="grid grid-cols-2 gap-4">
              <Field label="Seasonal Peak — From" name="peakFrom" />
              <Field label="Seasonal Peak — To" name="peakTo" />
            </div>
            <Field label="Avg # of Pallets / SKU" name="avgPalletsPerSku" />
            <div className="grid grid-cols-2 gap-4">
              <Field label="High Movers" name="highMovers" />
              <Field label="Low Movers" name="lowMovers" />
            </div>
            <Field label="Number of SKUs Stored" name="numSkus" />
            <Field label="Minimum Pallets Produced / SKU" name="minPalletsPerSku" />
            <Field label="Estimated % High Movers (of total SKUs)" name="percentHighMovers" />
          </div>

          <TextField
            label="Unit Load Type / Description"
            name="unitLoadType"
            placeholder="e.g. Pallet with cardboard gaylord. 48W x 40L x 96H with < 1.5” overhang."
            rows={3}
          />

          <div className="grid md:grid-cols-2 gap-5">
            <RadioGroup
              label="Unit Load Wrapping"
              name="unitLoadWrapping"
              options={[
                { label: "Stretch Wrapped", value: "Stretch Wrapped" },
                { label: "Shrink Wrapped", value: "Shrink Wrapped" },
                { label: "Not Wrapped", value: "Not Wrapped" },
              ]}
            />
            <RadioGroup
              label="Pallet Type"
              name="palletType"
              options={[
                { label: "GMA", value: "GMA" },
                { label: "CHEP", value: "CHEP" },
                { label: "Euro Pallet", value: "Euro Pallet" },
                { label: "Slave Board", value: "Slave Board" },
              ]}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <Field label="% Manually Picked / Mixed" name="percentManualPicked" />
            <Field label="% Manually Palletized" name="percentManualPalletized" />
            <Field label="% Automatic Palletized" name="percentAutoPalletized" />
          </div>
        </div>
      </SectionCard>

      {/* Unit Load Dimensions */}
      <SectionCard title="Unit Load Dimensions">
        <div className="space-y-3 overflow-x-auto">
          <div className="hidden md:grid grid-cols-6 gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide pb-2 border-b border-border">
            <span>Pallet</span>
            <span>Length</span>
            <span>Width</span>
            <span>Height</span>
            <span>Weight</span>
            <span>% / Type</span>
          </div>
          <DimRow label="Heaviest Pallet" prefix="heaviest" />
          <DimRow label="Lightest Pallet" prefix="lightest" />
          <DimRow label="Average Pallet" prefix="average" />
          <DimRow label="Pallet 1" prefix="pallet1" />
          <DimRow label="Pallet 2" prefix="pallet2" />
          <DimRow label="Pallet 3" prefix="pallet3" />
          <DimRow label="Pallet 4" prefix="pallet4" />
          <DimRow label="Pallet 5" prefix="pallet5" />
        </div>
      </SectionCard>

      {/* WMS / ERP */}
      <SectionCard title="WMS / ERP">
        <div className="space-y-5">
          <TextField label="Software Type / Describe Functionality" name="wmsSoftware" />
          <TextField label="Software Interface Requirements" name="softwareInterface" />
        </div>
      </SectionCard>

      {/* Description of Operation */}
      <SectionCard title="Description of Operation & Rates">
        <TextField
          label="Briefly Describe Your Operation"
          name="operationDescription"
          placeholder="Tell us how your operation runs day to day..."
          rows={6}
        />
      </SectionCard>

      {/* Operational Information */}
      <SectionCard
        title="Operational Information"
        description="Peak throughput and move time by area. If possible, provide movement data via Excel."
      >
        <div className="space-y-3">
          <div className="hidden md:grid grid-cols-4 gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide pb-2 border-b border-border">
            <span>Area</span>
            <span>Scheduling (hrs/day)</span>
            <span>Peak Pallets/hr</span>
            <span>Pallets per Day</span>
          </div>
          <ThroughputRow label="Production" prefix="production" />
          <ThroughputRow label="Shipping" prefix="shipping" />
          <ThroughputRow label="Receiving (other than production)" prefix="receiving" />
          <div className="pt-4">
            <TextField label="Movement Data Notes" name="movementNotes" rows={3} />
          </div>
        </div>
      </SectionCard>

      {/* Project Files & Drawings */}
      <SectionCard
        title="Project Files & Drawings"
        description="Upload drawings, PDFs, AutoCAD files, photos, spreadsheets, or any other project details."
      >
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            addFiles(e.dataTransfer.files)
          }}
          className="border-2 border-dashed border-border rounded-xl p-6 sm:p-8 text-center bg-muted/30 transition-colors hover:border-primary/50"
        >
          <UploadCloud className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-sm text-foreground font-medium mb-1">Drag &amp; drop files here, or click to browse</p>
          <p className="text-xs text-muted-foreground mb-4">PDF, DWG, DXF, images, Word, Excel and more.</p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => addFiles(e.target.files)}
            accept=".pdf,.dwg,.dxf,.doc,.docx,.xls,.xlsx,.csv,.png,.jpg,.jpeg,.gif,.zip,.rar,.txt"
          />
          <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
            <UploadCloud className="mr-2 h-4 w-4" />
            Choose Files
          </Button>
        </div>

        {files.length > 0 && (
          <ul className="mt-4 space-y-2">
            {files.map((file, index) => (
              <li
                key={`${file.name}-${index}`}
                className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-3 py-2"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground truncate">{file.name}</span>
                  <span className="text-xs text-muted-foreground flex-shrink-0">{formatBytes(file.size)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                  aria-label={`Remove ${file.name}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </SectionCard>

      {/* Submit */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-muted/40 border border-border rounded-xl p-6">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <FileSpreadsheet className="w-5 h-5 text-primary flex-shrink-0" />
          <span>Your data is encrypted and kept confidential, and is for design use only.</span>
        </div>
        <Button
          type="submit"
          size="lg"
          className="bg-accent hover:bg-accent/90 text-accent-foreground w-full sm:w-auto"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit"
          )}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground text-center">
        This site is protected by reCAPTCHA and the Google{" "}
        <a href="https://policies.google.com/privacy" className="underline hover:text-foreground" target="_blank" rel="noopener noreferrer">Privacy Policy</a>{" "}
        and{" "}
        <a href="https://policies.google.com/terms" className="underline hover:text-foreground" target="_blank" rel="noopener noreferrer">Terms of Service</a>{" "}
        apply.
      </p>
    </form>
  )
}
