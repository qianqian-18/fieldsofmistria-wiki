"use client";
import { useState } from "react";
import people from "@/content/data/characters.json";
import { language, normalize, ui } from "@/lib/i18n/ui";

export function Characters({locale}:{locale:string}) {
  const [query, setQuery] = useState("");
  const [season, setSeason] = useState("");
  const lang = language(locale);
  const t = ui(lang);
  const rows = people.filter(p => (!season || season === p.season) &&
    normalize([p.name,p.gift,p.loved,p.hated,...Object.values(p.translations).flatMap(v => Object.values(v))].join(" ")).includes(normalize(query.trim())));
  return <section className="finder">
    <h2>{t.people}</h2><p>{t.note}</p>
    <label>{t.name}<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="March" /></label>
    <label>{t.season}<select value={season} onChange={e => setSeason(e.target.value)}>
      <option value="">{t.filter}</option>
      {ui("en").seasons.map((s,i) => <option key={s} value={s}>{t.seasons[i]}</option>)}
    </select></label>
    <p role="status">{rows.length ? rows.length + " / " + people.length : t.none}</p>
    <a href="../fields-of-mistria-romance/">{t.marriage} →</a>
    <div className="roster">{rows.map(p => {
      const local = lang === "en" ? p : p.translations[lang];
      const date = t.seasons[ui("en").seasons.indexOf(p.season)];
      return <article key={p.name}>
        <h3><span aria-hidden="true">{p.name.slice(0,2)}</span>{local.name}
          {local.name !== p.name && <small>{p.name}</small>}</h3>
        <dl><div><dt>{t.birthday}</dt><dd>{date} {p.day}</dd></div>
          {(["gift","loved","hated"] as const).map(k =>
            <div key={k}><dt>{t[k]}</dt><dd>{local[k]}{local[k] !== p[k] && <small lang="en">{p[k]}</small>}</dd></div>)}
        </dl></article>;
    })}</div>
  </section>;
}
