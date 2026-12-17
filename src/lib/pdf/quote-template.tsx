import React from 'react'
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from '@react-pdf/renderer'

Font.register({
  family: 'Inter',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiJ-Ek-_EeA.woff2', fontWeight: 400 },
    { src: 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuI6fAZ9hiJ-Ek-_EeA.woff2', fontWeight: 500 },
    { src: 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuGKYAZ9hiJ-Ek-_EeA.woff2', fontWeight: 600 },
    { src: 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuFuYAZ9hiJ-Ek-_EeA.woff2', fontWeight: 700 },
  ],
})

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Inter',
    fontSize: 10,
    padding: 40,
    color: '#0D0F14',
    lineHeight: 1.5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    paddingBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#E2E4E6',
  },
  companyInfo: {
    flex: 1,
  },
  companyName: {
    fontSize: 18,
    fontWeight: 700,
    marginBottom: 6,
  },
  companyDetail: {
    fontSize: 10,
    color: '#4E525A',
    marginBottom: 2,
  },
  quoteInfo: {
    textAlign: 'right',
    alignItems: 'flex-end',
  },
  quoteTitle: {
    fontSize: 22,
    fontWeight: 700,
    color: '#17191F',
  },
  quoteNumber: {
    fontSize: 11,
    color: '#4E525A',
    marginTop: 3,
  },
  quoteDates: {
    marginTop: 8,
    fontSize: 10,
    color: '#4E525A',
  },
  recipientSection: {
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 9,
    textTransform: 'uppercase',
    color: '#9BA0A6',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  recipientName: {
    fontWeight: 600,
    marginBottom: 2,
  },
  recipientDetail: {
    color: '#0D0F14',
    marginBottom: 2,
  },
  introduction: {
    marginBottom: 20,
    padding: 12,
    backgroundColor: '#F5F7F9',
    borderRadius: 6,
  },
  introText: {
    color: '#4E525A',
    fontSize: 10,
  },
  table: {
    marginBottom: 20,
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderBottomColor: '#E2E4E6',
    paddingBottom: 8,
    marginBottom: 4,
  },
  tableHeaderCell: {
    fontSize: 9,
    textTransform: 'uppercase',
    color: '#9BA0A6',
    letterSpacing: 0.5,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#EFF1F3',
    paddingVertical: 10,
    alignItems: 'flex-start',
  },
  colDescription: {
    width: '45%',
    paddingRight: 8,
  },
  colQty: {
    width: '10%',
    textAlign: 'center',
  },
  colUnitPrice: {
    width: '15%',
    textAlign: 'right',
  },
  colTax: {
    width: '10%',
    textAlign: 'center',
  },
  colTotal: {
    width: '20%',
    textAlign: 'right',
  },
  itemName: {
    fontWeight: 500,
    marginBottom: 2,
  },
  itemDesc: {
    fontSize: 9,
    color: '#4E525A',
  },
  cellText: {
    fontSize: 10,
  },
  cellTextBold: {
    fontSize: 10,
    fontWeight: 600,
  },
  summaryContainer: {
    alignItems: 'flex-end',
    marginBottom: 25,
  },
  summary: {
    width: 220,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  summaryLabel: {
    color: '#4E525A',
    fontSize: 10,
  },
  summaryValue: {
    fontSize: 10,
  },
  summaryDiscount: {
    color: '#B42318',
  },
  summaryTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
    marginTop: 6,
    borderTopWidth: 2,
    borderTopColor: '#E2E4E6',
  },
  summaryTotalLabel: {
    fontWeight: 600,
    fontSize: 11,
  },
  summaryTotalValue: {
    fontWeight: 700,
    fontSize: 14,
  },
  terms: {
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#EFF1F3',
  },
  termsText: {
    color: '#4E525A',
    fontSize: 10,
    whiteSpace: 'pre-wrap',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: 'center',
    color: '#9BA0A6',
    fontSize: 9,
  },
})

export interface QuoteData {
  quote_number: string
  name: string
  recipient_name: string | null
  recipient_company: string | null
  recipient_email: string | null
  recipient_address: string | null
  quote_date: string
  valid_until: string | null
  introduction: string | null
  terms: string | null
  subtotal: number
  discount_amount: number
  tax_amount: number
  total: number
  currency: string
  quote_lines: Array<{
    name: string
    description: string | null
    quantity: number
    unit_price: number
    subtotal: number
    tax_rate: number
  }>
}

export interface OrganizationData {
  name: string
  website: string | null
  billing_email: string | null
  billing_address: string | null
}

interface QuotePDFProps {
  quote: QuoteData
  organization: OrganizationData
}

function formatCurrency(value: number, currency: string): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
  }).format(value)
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function QuotePDF({ quote, organization }: QuotePDFProps) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View style={styles.companyInfo}>
            <Text style={styles.companyName}>{organization.name}</Text>
            {organization.billing_address && (
              <Text style={styles.companyDetail}>{organization.billing_address}</Text>
            )}
            {organization.billing_email && (
              <Text style={styles.companyDetail}>{organization.billing_email}</Text>
            )}
            {organization.website && (
              <Text style={styles.companyDetail}>{organization.website}</Text>
            )}
          </View>
          <View style={styles.quoteInfo}>
            <Text style={styles.quoteTitle}>DEVIS</Text>
            <Text style={styles.quoteNumber}>{quote.quote_number}</Text>
            <View style={styles.quoteDates}>
              <Text>Date: {formatDate(quote.quote_date)}</Text>
              {quote.valid_until && (
                <Text>Valide jusqu&apos;au: {formatDate(quote.valid_until)}</Text>
              )}
            </View>
          </View>
        </View>

        {(quote.recipient_name || quote.recipient_company) && (
          <View style={styles.recipientSection}>
            <Text style={styles.sectionLabel}>Destinataire</Text>
            {quote.recipient_name && (
              <Text style={styles.recipientName}>{quote.recipient_name}</Text>
            )}
            {quote.recipient_company && (
              <Text style={styles.recipientDetail}>{quote.recipient_company}</Text>
            )}
            {quote.recipient_email && (
              <Text style={styles.recipientDetail}>{quote.recipient_email}</Text>
            )}
            {quote.recipient_address && (
              <Text style={styles.recipientDetail}>{quote.recipient_address}</Text>
            )}
          </View>
        )}

        {quote.introduction && (
          <View style={styles.introduction}>
            <Text style={styles.introText}>{quote.introduction}</Text>
          </View>
        )}

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <View style={styles.colDescription}>
              <Text style={styles.tableHeaderCell}>Description</Text>
            </View>
            <View style={styles.colQty}>
              <Text style={styles.tableHeaderCell}>Qte</Text>
            </View>
            <View style={styles.colUnitPrice}>
              <Text style={styles.tableHeaderCell}>Prix unit. HT</Text>
            </View>
            <View style={styles.colTax}>
              <Text style={styles.tableHeaderCell}>TVA</Text>
            </View>
            <View style={styles.colTotal}>
              <Text style={styles.tableHeaderCell}>Total HT</Text>
            </View>
          </View>

          {quote.quote_lines.map((line, index) => (
            <View key={index} style={styles.tableRow}>
              <View style={styles.colDescription}>
                <Text style={styles.itemName}>{line.name}</Text>
                {line.description && (
                  <Text style={styles.itemDesc}>{line.description}</Text>
                )}
              </View>
              <View style={styles.colQty}>
                <Text style={styles.cellText}>{line.quantity}</Text>
              </View>
              <View style={styles.colUnitPrice}>
                <Text style={styles.cellText}>
                  {formatCurrency(line.unit_price, quote.currency)}
                </Text>
              </View>
              <View style={styles.colTax}>
                <Text style={styles.cellText}>{line.tax_rate}%</Text>
              </View>
              <View style={styles.colTotal}>
                <Text style={styles.cellTextBold}>
                  {formatCurrency(line.subtotal, quote.currency)}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.summaryContainer}>
          <View style={styles.summary}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Sous-total HT</Text>
              <Text style={styles.summaryValue}>
                {formatCurrency(quote.subtotal, quote.currency)}
              </Text>
            </View>
            {quote.discount_amount > 0 && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Remise</Text>
                <Text style={[styles.summaryValue, styles.summaryDiscount]}>
                  -{formatCurrency(quote.discount_amount, quote.currency)}
                </Text>
              </View>
            )}
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>TVA</Text>
              <Text style={styles.summaryValue}>
                {formatCurrency(quote.tax_amount, quote.currency)}
              </Text>
            </View>
            <View style={styles.summaryTotalRow}>
              <Text style={styles.summaryTotalLabel}>Total TTC</Text>
              <Text style={styles.summaryTotalValue}>
                {formatCurrency(quote.total, quote.currency)}
              </Text>
            </View>
          </View>
        </View>

        {quote.terms && (
          <View style={styles.terms}>
            <Text style={styles.sectionLabel}>Conditions</Text>
            <Text style={styles.termsText}>{quote.terms}</Text>
          </View>
        )}

        <Text style={styles.footer}>
          {organization.name} - {quote.quote_number}
        </Text>
      </Page>
    </Document>
  )
}
