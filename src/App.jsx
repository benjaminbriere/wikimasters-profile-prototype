import { useEffect, useMemo, useState } from 'react'
import { Bell, BookOpen, Check, ChevronDown, ChevronUp, Coins, Eye, EyeOff, Gamepad2, GripVertical, Handshake, Image, Layers3, Menu, Package, Palette, Pencil, Save, Settings2, Shield, ShoppingBag, Sparkles, Swords, Trophy, UserRound, X } from 'lucide-react'
import { bannerOptions, cards, groups, images, navItems, themes } from './data'

const DEFAULTS = { banner: 'blackpink', background: true, cardStyle: 'full', frame: 'pink', theme: 'pink', visible: { showcase: true, blackpink: true, groups: true }, order: ['showcase', 'blackpink', 'groups'] }
const icons = [Package, BookOpen, Handshake, ShoppingBag, UserRound, Image, Gamepad2, UserRound, Bell, Swords, Trophy, Sparkles, Trophy, Settings2]
const frameColors = { none: '#3b4440', blue: '#69a6ec', violet: '#ae72e9', pink: '#ee6f9d', gold: '#f3a52f' }

function useSettings() {
  const [settings, setSettings] = useState(() => { try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem('wm-profile') || '{}') } } catch { return DEFAULTS } })
  useEffect(() => localStorage.setItem('wm-profile', JSON.stringify(settings)), [settings])
  return [settings, setSettings]
}

function Sidebar() {
  return <aside className="sidebar"><div className="brand"><span>Wiki</span>Masters</div><div className="nav-list">{navItems.map((item, i) => { const Icon = icons[i]; return <button className={`nav-item ${item === 'Profil' ? 'active' : ''}`} key={item}><Icon size={18}/><span>{item}</span>{item === 'Profil' ? <i/> : null}</button> })}</div></aside>
}

function Topbar({ onOpen }) {
  return <header className="topbar"><button className="mobile-menu" aria-label="Menu"><Menu/></button><div className="mobile-brand"><span>Wiki</span>Masters</div><button className="edit-profile" onClick={onOpen}><Pencil size={15}/> Personnaliser</button><div className="wallet"><Coins size={15}/> 999</div><button className="bell" aria-label="Notifications"><Bell size={18}/><b>4</b></button></header>
}

function ProfileHero({ settings, onOpen }) {
  const banner = bannerOptions.find(x => x.id === settings.banner) || bannerOptions[0]
  return <section className="profile-hero" style={{ '--banner': `url("${banner.image}")` }}>
    <div className="hero-media"/><div className="hero-shade"/>
    <div className="profile-identity"><div className="avatar-wrap"><img src={images.rose} alt="Rosé"/><button onClick={onOpen} aria-label="Modifier le profil"><Pencil size={14}/></button></div><div><h1>RoseLaQueen</h1><p>46 724 cartes · Depuis 2026</p></div></div>
    <div className="tags">{['🎤 Kpop ×77','🗺 Japon ×37','🇫🇷 Normandie ×26','⚽ Arsenal ×15','🏎 F1 ×12','🎀 Kdrama ×7','🎨 Artiste ×7','🏴‍☠️ One piece ×7'].map(x => <span key={x}>{x}</span>)}</div>
    <label className="visibility">Visible de tous <input type="checkbox" defaultChecked/><span/></label>
  </section>
}

function Card({ card, style, frame }) {
  return <article className={`game-card ${style}`} style={{ '--frame': frameColors[frame] }}>
    <img src={card.image} alt={card.name}/><div className="card-fade"/><b className="rarity">{card.rarity}</b>
    <div className="card-copy"><h3>{card.name}</h3><p>{card.desc}</p><div className="stats"><span><Swords/> {card.attack}</span><span><Shield/> {card.shield}</span></div></div>
  </article>
}

function SectionHeader({ title, visible, onToggle, onUp, onDown, first, last }) {
  return <div className="section-header"><GripVertical className="drag" size={19}/><h2>{title}</h2><div className="section-actions"><button disabled={first} onClick={onUp} aria-label="Monter"><ChevronUp/></button><button disabled={last} onClick={onDown} aria-label="Descendre"><ChevronDown/></button><button onClick={onToggle} aria-label={visible ? 'Masquer' : 'Afficher'}>{visible ? <Eye/> : <EyeOff/>}</button></div></div>
}

function ProfileSection({ id, settings, setSettings, index }) {
  const visible = settings.visible[id]
  const move = direction => setSettings(s => { const order = [...s.order]; const target = index + direction; if (target < 0 || target >= order.length) return s; [order[index], order[target]] = [order[target], order[index]]; return { ...s, order } })
  const toggle = () => setSettings(s => ({ ...s, visible: { ...s.visible, [id]: !s.visible[id] } }))
  const meta = id === 'showcase' ? { title: '🏆 Vitrine' } : groups.find(x => x.id === id)
  return <section className={`showcase-section ${visible ? '' : 'hidden-section'}`}><SectionHeader title={meta.title} visible={visible} onToggle={toggle} onUp={() => move(-1)} onDown={() => move(1)} first={index === 0} last={index === settings.order.length - 1}/>{visible ? (id === 'showcase' ? <div className="cards-row">{cards.map(card => <Card key={card.id} card={card} style={settings.cardStyle} frame={settings.frame}/>)}</div> : <div className="media-row">{meta.cards.map((src, i) => <img src={src} alt={`${meta.title} ${i + 1}`} key={src}/>)}</div>) : <p className="section-off">Cette section est masquée sur le profil public.</p>}</section>
}

function Choice({ active, children, onClick }) { return <button className={`choice ${active ? 'selected' : ''}`} onClick={onClick}>{children}{active ? <Check size={15}/> : null}</button> }

function Customizer({ open, onClose, settings, setSettings }) {
  const [tab, setTab] = useState('appearance')
  const banner = bannerOptions.find(x => x.id === settings.banner)
  return <aside className={`customizer ${open ? 'open' : ''}`} aria-hidden={!open}><div className="sheet-grabber"/><div className="custom-head"><div><h2>Personnaliser le profil</h2></div><button onClick={onClose} aria-label="Fermer"><X/></button></div>
    <div className="tabs">{[['appearance','Apparence',Palette],['cards','Cartes',Layers3],['layout','Mise en page',GripVertical]].map(([id,label,Icon]) => <button className={tab === id ? 'active' : ''} onClick={() => setTab(id)} key={id}><Icon/>{label}</button>)}</div>
    <div className="custom-body">
      {tab === 'appearance' ? <>
        <div className="field"><label>Bannière Wikipédia</label><div className="banner-grid">{bannerOptions.map(option => <button title={option.label} className={option.id === settings.banner ? 'selected' : ''} onClick={() => setSettings(s => ({ ...s, banner: option.id }))} key={option.id}><img src={option.image} alt={option.label}/><span>{option.label}</span></button>)}</div></div>
        <div className="field inline-field"><div><label>Fond du profil</label><small>Image de la bannière, floutée</small></div><button className={`switch ${settings.background ? 'on' : ''}`} onClick={() => setSettings(s => ({ ...s, background: !s.background }))}><span/></button></div>
        <div className="field"><label>Thème automatique</label><small>Palette extraite de « {banner.label} »</small><div className="theme-row">{themes.map(t => <button aria-label={t.id} className={settings.theme === t.id ? 'selected' : ''} style={{ background: t.color }} onClick={() => setSettings(s => ({ ...s, theme: t.id }))} key={t.id}>{settings.theme === t.id ? <Check/> : null}</button>)}</div></div>
      </> : null}
      {tab === 'cards' ? <><div className="field"><label>Style des cartes</label><div className="choice-row"><Choice active={settings.cardStyle === 'classic'} onClick={() => setSettings(s => ({ ...s, cardStyle: 'classic' }))}>Classique</Choice><Choice active={settings.cardStyle === 'full'} onClick={() => setSettings(s => ({ ...s, cardStyle: 'full' }))}>Full-art</Choice></div></div><div className="field"><label>Cadre</label><div className="frames">{Object.entries(frameColors).map(([id,color]) => <button title={id} className={settings.frame === id ? 'selected' : ''} style={{ '--color': color }} onClick={() => setSettings(s => ({ ...s, frame: id }))} key={id}><span/></button>)}</div></div></> : null}
      {tab === 'layout' ? <><p className="helper">Réorganisez les modules avec les flèches du profil, puis choisissez lesquels montrer.</p>{settings.order.map(id => <div className="layout-row" key={id}><GripVertical/><span>{id === 'showcase' ? 'Vitrine' : groups.find(x => x.id === id).title}</span><button onClick={() => setSettings(s => ({ ...s, visible: { ...s.visible, [id]: !s.visible[id] } }))}>{settings.visible[id] ? <Eye/> : <EyeOff/>}</button></div>)}</> : null}
    </div>
    <div className="wiki-note"><Image size={15}/> Images issues des articles Wikipédia uniquement</div><div className="custom-footer"><button className="reset" onClick={() => setSettings(DEFAULTS)}>Réinitialiser</button><button className="save" onClick={onClose}><Save size={17}/> Enregistrer</button></div>
  </aside>
}

export default function App() {
  const [settings, setSettings] = useSettings(); const [open, setOpen] = useState(true)
  const theme = useMemo(() => themes.find(x => x.id === settings.theme)?.color || themes[1].color, [settings.theme])
  const banner = bannerOptions.find(x => x.id === settings.banner) || bannerOptions[0]
  return <div className="app" style={{ '--accent': theme, '--page-image': settings.background ? `url("${banner.image}")` : 'none' }}><div className="page-background"/><Sidebar/><main><Topbar onOpen={() => setOpen(true)}/><div className="content"><ProfileHero settings={settings} onOpen={() => setOpen(true)}/><div className="unique"><strong>46 724</strong><span>Cartes uniques</span></div>{settings.order.map((id, index) => <ProfileSection id={id} key={id} index={index} settings={settings} setSettings={setSettings}/>)}</div></main>{open ? <button className="backdrop" onClick={() => setOpen(false)} aria-label="Fermer"/> : null}<Customizer open={open} onClose={() => setOpen(false)} settings={settings} setSettings={setSettings}/></div>
}
