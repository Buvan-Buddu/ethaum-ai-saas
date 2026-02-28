import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Rocket, Search, LayoutGrid, Users, BarChart3, Menu, X, Sun, Moon } from 'lucide-react'
import { Switch } from './ui/switch'

const Navbar = () => {
    const location = useLocation()
    const [isOpen, setIsOpen] = React.useState(false)
    const [theme, setTheme] = React.useState('dark')

    const navLinks = [
        { name: 'Startups', path: '/startups', icon: Search },
        { name: 'Quadrant', path: '/quadrant', icon: LayoutGrid },
        { name: 'Enterprise', path: '/enterprise', icon: Users },
        { name: 'Dashboard', path: '/dashboard', icon: BarChart3 },
    ]

    const isActive = (path) => location.pathname === path

    React.useEffect(() => {
        const saved = localStorage.getItem('ethaum_theme')
        const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)')?.matches
        const initial = saved || (prefersDark ? 'dark' : 'light')
        setTheme(initial)
    }, [])

    React.useEffect(() => {
        const root = document.documentElement
        root.classList.toggle('dark', theme === 'dark')
        root.classList.toggle('light', theme === 'light')
        localStorage.setItem('ethaum_theme', theme)
    }, [theme])

    return (
        <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-white/5">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-20">
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-accent/20">
                            <Rocket className="text-white scale-110" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-white">EthAum<span className="text-accent-light">.ai</span></span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`flex items-center space-x-1.5 text-sm font-medium transition-colors duration-200 ${isActive(link.path)
                                    ? 'text-accent-light'
                                    : 'text-slate-600 hover:text-slate-900 dark:text-white/60 dark:hover:text-white'
                                    }`}
                            >
                                <link.icon size={16} />
                                <span>{link.name}</span>
                            </Link>
                        ))}
                        <div className="flex items-center gap-3 pl-2 border-l border-slate-200 dark:border-white/10">
                            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-white/60">
                                {theme === 'dark' ? <Moon size={14} /> : <Sun size={14} />}
                                <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
                            </div>
                            <Switch checked={theme === 'dark'} onCheckedChange={(v) => setTheme(v ? 'dark' : 'light')} />
                        </div>

                        <Link to="/submit" className="btn-primary flex items-center space-x-2">
                            <Rocket size={16} />
                            <span>Launch Startup</span>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-slate-600 hover:text-slate-900 dark:text-white/60 dark:hover:text-white"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden bg-white dark:bg-card border-b border-slate-200 dark:border-white/5 p-4 space-y-4 absolute w-full top-20 shadow-2xl animate-fadeIn">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${isActive(link.path)
                                ? 'bg-accent/10 text-accent-light'
                                : 'text-slate-600 hover:bg-black/5 hover:text-slate-900 dark:text-white/60 dark:hover:bg-white/5 dark:hover:text-white'
                                }`}
                            onClick={() => setIsOpen(false)}
                        >
                            <link.icon size={20} />
                            <span className="font-medium">{link.name}</span>
                        </Link>
                    ))}

                    <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-slate-200 dark:border-white/10">
                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-white/80">
                            {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
                            <span>{theme === 'dark' ? 'Dark mode' : 'Light mode'}</span>
                        </div>
                        <Switch checked={theme === 'dark'} onCheckedChange={(v) => setTheme(v ? 'dark' : 'light')} />
                    </div>

                    <Link
                        to="/submit"
                        className="btn-primary w-full flex items-center justify-center space-x-2 py-4"
                        onClick={() => setIsOpen(false)}
                    >
                        <Rocket size={18} />
                        <span>Launch Startup</span>
                    </Link>
                </div>
            )}
        </nav>
    )
}

export default Navbar
