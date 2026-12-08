import type { Metadata } from 'next'

export const metadata: Metadata = {
 title: 'Signature Electronique | ProspectHub',
 description: 'Faites signer vos documents en quelques clics avec la signature electronique integree ProspectHub. Conformite eIDAS, workflow automatise.',
}

export default function ESignatureLayout({
 children,
}: {
 children: React.ReactNode
}) {
 return children
}
