import { useState } from 'react'
import styles from './ExportButtons.module.css'

export default function ExportButtons({ product, stats }) {
  const [pdfLoading, setPdfLoading] = useState(false)
  const [xlsxLoading, setXlsxLoading] = useState(false)

  const handlePDF = async () => {
    setPdfLoading(true)

    try {
      const { default: jsPDF } = await import('jspdf')
      const { default: autoTable } = await import('jspdf-autotable')

      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      })

      const pageW = doc.internal.pageSize.getWidth()

      // Header
      doc.setFillColor(10, 10, 15)
      doc.rect(0, 0, pageW, 40, 'F')

      doc.setTextColor(241, 245, 249)
      doc.setFontSize(20)
      doc.setFont('helvetica', 'bold')
      doc.text('Price Tracker', 14, 18)

      doc.setFontSize(10)
      doc.setFont('helvetica', 'normal')
      doc.setTextColor(100, 116, 139)
      doc.text('Price Analysis Report', 14, 26)
      doc.text(
        `Generated: ${new Date().toLocaleDateString()}`,
        14,
        33
      )

      // Product details
      doc.setTextColor(241, 245, 249)
      doc.setFontSize(14)
      doc.setFont('helvetica', 'bold')
      doc.text(product.nickname, 14, 52)

      doc.setFontSize(9)
      doc.setFont('helvetica', 'normal')
      doc.setTextColor(100, 116, 139)
      doc.text(product.url, 14, 59, {
        maxWidth: pageW - 28,
      })

      // Stats table
      doc.setTextColor(241, 245, 249)
      doc.setFontSize(12)
      doc.setFont('helvetica', 'bold')
      doc.text('Statistics', 14, 72)

      const fmt = (n) => `$${Number(n).toFixed(2)}`

      autoTable(doc, {
        startY: 76,
        head: [['Metric', 'Value']],
        body: [
          ['Current Price', fmt(product.currentPrice)],
          ['Lowest Price', fmt(stats.min)],
          ['Highest Price', fmt(stats.max)],
          ['Average Price', fmt(stats.avg)],
          ['Total Records', String(product.priceHistory?.length || 0)],
        ],
        styles: {
          fillColor: [17, 17, 24],
          textColor: [241, 245, 249],
          fontSize: 9,
        },
        headStyles: {
          fillColor: [59, 130, 246],
          textColor: [255, 255, 255],
        },
        alternateRowStyles: {
          fillColor: [19, 19, 28],
        },
        margin: {
          left: 14,
          right: 14,
        },
      })

      // Price history
      const afterStats = doc.lastAutoTable.finalY + 10

      doc.setFontSize(12)
      doc.setFont('helvetica', 'bold')
      doc.text('Price History', 14, afterStats)

      const historyRows = (product.priceHistory || []).map((h, i) => [
        String(i + 1),
        fmt(h.price),
        h.date,
      ])

      autoTable(doc, {
        startY: afterStats + 4,
        head: [['#', 'Price', 'Date']],
        body: historyRows,
        styles: {
          fillColor: [17, 17, 24],
          textColor: [241, 245, 249],
          fontSize: 8,
        },
        headStyles: {
          fillColor: [59, 130, 246],
          textColor: [255, 255, 255],
        },
        alternateRowStyles: {
          fillColor: [19, 19, 28],
        },
        margin: {
          left: 14,
          right: 14,
        },
      })

      doc.save(
        `${product.nickname.replace(/\s+/g, '_')}_price_report.pdf`
      )
    } catch (err) {
      console.error('PDF export failed:', err)
      alert('PDF export failed. Please try again.')
    } finally {
      setPdfLoading(false)
    }
  }

  const handleExcel = async () => {
    setXlsxLoading(true)

    try {
      const XLSX = await import('xlsx')

      const detailsSheet = XLSX.utils.aoa_to_sheet([
        ['Product Details'],
        ['Nickname', product.nickname],
        ['Name', product.name],
        ['URL', product.url],
        ['Current Price', product.currentPrice],
        [],
        ['Statistics'],
        ['Lowest Price', stats.min],
        ['Highest Price', stats.max],
        ['Average Price', stats.avg],
        ['Total Records', product.priceHistory?.length || 0],
      ])

      const historyData = [
        ['Record ID', 'Price', 'Date'],
        ...(product.priceHistory || []).map((h, i) => [
          i + 1,
          h.price,
          h.date,
        ]),
      ]

      const historySheet = XLSX.utils.aoa_to_sheet(historyData)

      const wb = XLSX.utils.book_new()

      XLSX.utils.book_append_sheet(
        wb,
        detailsSheet,
        'Product Details'
      )

      XLSX.utils.book_append_sheet(
        wb,
        historySheet,
        'Price History'
      )

      XLSX.writeFile(
        wb,
        `${product.nickname.replace(/\s+/g, '_')}_prices.xlsx`
      )
    } catch (err) {
      console.error('Excel export failed:', err)
      alert('Excel export failed. Please try again.')
    } finally {
      setXlsxLoading(false)
    }
  }

  return (
    <div className={styles.wrap}>
      <button
        className={styles.btn}
        onClick={handlePDF}
        disabled={pdfLoading}
      >
        {pdfLoading ? (
          <>
            <span className={styles.spinner} />
            Generating...
          </>
        ) : (
          <>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 16v-8" />
              <polyline points="8 12 12 8 16 12" />
              <line x1="4" y1="20" x2="20" y2="20" />
            </svg>
            Export PDF
          </>
        )}
      </button>

      <button
        className={styles.btn}
        onClick={handleExcel}
        disabled={xlsxLoading}
      >
        {xlsxLoading ? (
          <>
            <span className={styles.spinner} />
            Generating...
          </>
        ) : (
          <>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="3" x2="21" y2="21" />
              <line x1="3" y1="21" x2="21" y2="3" />
            </svg>
            Export Excel
          </>
        )}
      </button>
    </div>
  )
}