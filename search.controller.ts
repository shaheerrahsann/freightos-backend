// Backend: search.controller.ts (Fastify/Express)
export async function globalSearch(req, reply) {
  const { q, limit = 10 } = req.query;
  
  if (!q || q.length < 2) {
    return reply.code(400).send({
      success: false,
      message: 'Search query must be at least 2 characters',
    });
  }
  
  // Parallel search across all entities
  const [jobs, customers, invoices, shipments, documents, bookings, quotations] = await Promise.all([
    prisma.job.findMany({
      where: {
        OR: [
          { jobNumber: { contains: q, mode: 'insensitive' } },
          { customer: { companyName: { contains: q, mode: 'insensitive' } } },
          { jobMode: { contains: q, mode: 'insensitive' } },
        ],
      },
      include: { customer: true },
      take: limit,
    }),
    prisma.customer.findMany({
      where: {
        OR: [
          { companyName: { contains: q, mode: 'insensitive' } },
          { companyCode: { contains: q, mode: 'insensitive' } },
          { email: { contains: q, mode: 'insensitive' } },
        ],
      },
      take: limit,
    }),
    prisma.invoice.findMany({
      where: {
        OR: [
          { invoiceNumber: { contains: q, mode: 'insensitive' } },
          { customer: { companyName: { contains: q, mode: 'insensitive' } } },
        ],
      },
      include: { customer: true },
      take: limit,
    }),
    prisma.shipment.findMany({
      where: {
        OR: [
          { shipmentNumber: { contains: q, mode: 'insensitive' } },
          { containerNumber: { contains: q, mode: 'insensitive' } },
          { mawbHawb: { contains: q, mode: 'insensitive' } },
        ],
      },
      take: limit,
    }),
    prisma.document.findMany({
      where: {
        OR: [
          { documentNumber: { contains: q, mode: 'insensitive' } },
          { fileName: { contains: q, mode: 'insensitive' } },
        ],
      },
      take: limit,
    }),
    // ... similar for bookings and quotations
  ]);
  
  // Map to SearchResult format
  const mapToResult = (item, type, href) => ({
    type,
    id: item.id,
    reference: item.jobNumber || item.companyCode || item.invoiceNumber || item.shipmentNumber || item.documentNumber,
    title: item.companyName || item.customer?.companyName || item.fileName || item.jobNumber,
    subtitle: item.jobMode || item.city || item.invoiceType || item.origin || item.documentType,
    status: item.jobStatus || item.status || (item.isActive ? 'ACTIVE' : 'INACTIVE'),
    date: item.createdAt,
    href,
  });
  
  const results = {
    jobs: jobs.map(j => mapToResult(j, 'job', `/operations/jobs/${j.id}`)),
    customers: customers.map(c => mapToResult(c, 'customer', `/sales/customers/${c.id}`)),
    invoices: invoices.map(i => mapToResult(i, 'invoice', `/finance/invoices/${i.id}`)),
    shipments: shipments.map(s => mapToResult(s, 'shipment', `/operations/shipments/${s.id}`)),
    documents: documents.map(d => mapToResult(d, 'document', `/documents/${d.id}`)),
    bookings: [],
    quotations: [],
    totalResults: jobs.length + customers.length + invoices.length + shipments.length + documents.length,
  };
  
  return reply.send({
    success: true,
    message: 'Search results',
    data: results,
  });
}