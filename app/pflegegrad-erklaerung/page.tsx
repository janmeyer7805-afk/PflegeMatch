import Link from 'next/link';

const ROWS = [
  {
    grad: 1,
    title: 'Geringe Beeinträchtigung',
    text: 'Hilfe bei einzelnen alltäglichen Aufgaben. Selbstständigkeit weitgehend erhalten.',
  },
  {
    grad: 2,
    title: 'Erhebliche Beeinträchtigung',
    text: 'Regelmäßige Unterstützung im Alltag, z. B. bei Körperpflege, Mobilität oder Haushalt.',
  },
  {
    grad: 3,
    title: 'Schwere Beeinträchtigung',
    text: 'Hoher Unterstützungsbedarf, oft mehrmals täglich – auch bei Demenz im mittleren Stadium.',
  },
  {
    grad: 4,
    title: 'Schwerste Beeinträchtigung',
    text: 'Umfassende Pflege rund um die Uhr, oft Bettlägerigkeit oder fortgeschrittene Demenz.',
  },
  {
    grad: 5,
    title: 'Schwerste Beeinträchtigung mit besonderen Anforderungen',
    text: 'Intensivste Versorgung, in der Regel mit medizinischer Spezialpflege.',
  },
];

export default function PflegegradPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Was ist der Pflegegrad?
      </h1>
      <p className="text-base text-gray-700 leading-relaxed mb-8">
        Der Pflegegrad legt fest, wie stark eine Person im Alltag auf
        Unterstützung angewiesen ist. Er wird vom Medizinischen Dienst (MD) auf
        Basis eines Begutachtungsgesprächs ermittelt. Insgesamt gibt es fünf
        Pflegegrade – von leichter Hilfe (Grad 1) bis zur intensivsten
        Versorgung (Grad 5).
      </p>

      <div className="overflow-x-auto mb-8 border border-gray-200 rounded-2xl">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-sm text-gray-700">
            <tr>
              <th className="p-4 font-semibold">Grad</th>
              <th className="p-4 font-semibold">Bedeutung</th>
            </tr>
          </thead>
          <tbody className="text-base">
            {ROWS.map((r) => (
              <tr key={r.grad} className="border-t border-gray-200 align-top">
                <td className="p-4 font-bold text-primary whitespace-nowrap">
                  Grad {r.grad}
                </td>
                <td className="p-4">
                  <div className="font-medium text-gray-900">{r.title}</div>
                  <div className="text-gray-700 mt-1">{r.text}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-base text-gray-700 mb-6">
        Noch keinen Pflegegrad? Das macht nichts – wir helfen Ihnen trotzdem
        weiter.
      </p>

      <Link
        href="/"
        className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-primary text-primary-fg rounded-lg font-semibold hover:bg-primary-hover transition"
      >
        Zurück zur Suche
      </Link>
    </div>
  );
}
