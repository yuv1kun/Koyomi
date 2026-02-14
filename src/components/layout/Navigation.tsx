"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Star,
  Moon,
  Globe,
  BarChart3,
  BookOpen,
  Settings,
  MapPin,
  Calendar,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/star-charts", label: "Star Charts", icon: Star },
  { href: "/eclipse-predictor", label: "Eclipse Predictor", icon: Moon },
  { href: "/planetary-calculator", label: "Planetary Calculator", icon: Globe },
  { href: "/comparative-analysis", label: "Comparative Analysis", icon: BarChart3 },
  { href: "/research", label: "Research", icon: BookOpen },
  { href: "/ai-assistant", label: "AI Assistant", icon: Sparkles },
  { href: "/docs", label: "Docs", icon: BookOpen },
];

export function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 flex items-center justify-center">
              {/* Sanskrit Om symbol stylized as astronomical symbol */}
              <div className="absolute inset-0 bg-gradient-to-br from-cosmic-purple to-stellar-blue rounded-full opacity-20 group-hover:opacity-40 transition-opacity" />
              <span className="text-2xl font-devanagari text-supernova-gold">ॐ</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-serif font-bold text-ghost-white tracking-wide">
                Koyomi
              </span>
              <span className="text-[10px] text-ghost-white/50 -mt-1 tracking-widest">
                暦 • Ancient Astronomy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "nav-link flex items-center gap-2 text-sm font-medium",
                    isActive && "active"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Date/Time/Location Selector */}
            <div className="hidden md:flex items-center gap-3 text-sm text-ghost-white/70">
              <button className="flex items-center gap-1.5 hover:text-ghost-white transition-colors">
                <Calendar className="w-4 h-4" />
                <span className="font-mono text-xs">
                  {new Date().toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </button>
              <div className="w-px h-4 bg-white/20" />
              <button className="flex items-center gap-1.5 hover:text-ghost-white transition-colors">
                <MapPin className="w-4 h-4" />
                <span className="text-xs">New Delhi</span>
              </button>
            </div>

            {/* Settings */}
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Settings className="w-5 h-5" />
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-dark border-t border-white/10 animate-fade-in">
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg text-ghost-white/80 hover:bg-white/5 transition-colors",
                    isActive && "bg-cosmic-purple/20 text-ghost-white"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
