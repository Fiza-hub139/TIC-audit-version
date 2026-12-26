import { Code2, Link2, Users } from 'lucide-react';
import { teamMembers } from '../data/teamData';

const links = [['linkedin', 'LinkedIn', Link2], ['github', 'GitHub', Code2]];

export default function TeamSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <h2 className="text-center text-3xl">Our team</h2>
      {teamMembers.length === 0 ? (
        <div className="glass mx-auto mt-8 max-w-md rounded-3xl border p-8 text-center">
          <Users className="mx-auto mb-3 h-8 w-8 text-[#159879]" />
          <p className="mx-auto">Team profiles are coming soon.</p>
        </div>
      ) : (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((m) => (
            <li key={m.name} className="glass lift rounded-3xl border p-6 text-center">
              {m.photo ? (
                <img src={m.photo} alt={m.name} loading="lazy" className="mx-auto h-28 w-28 rounded-full object-cover" />
              ) : (
                <span className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-[#12658F] text-3xl text-white">{m.name[0]}</span>
              )}
              <h3 className="mt-4 text-lg">{m.name}</h3>
              <p className="mx-auto text-sm font-semibold text-[#12658F]">{m.role}</p>
              <p className="mt-2 text-sm">{m.intro}</p>
              <div className="mt-4 flex justify-center gap-2">
                {links.filter(([k]) => m[k]?.startsWith('https://')).map(([k, label, Icon]) => (
                  <a key={k} href={m[k]} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs text-[#12658F] hover:bg-[#159879] hover:text-white">
                    <Icon className="h-4 w-4" />{label}
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
