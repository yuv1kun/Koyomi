"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Star,
  History,
  Bookmark,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const quickAccessItems = [
  { icon: Star, label: "Saved Charts", href: "/saved-charts" },
  { icon: History, label: "Calculation History", href: "/history" },
  { icon: Bookmark, label: "Bookmarked Events", href: "/bookmarks" },
  { icon: Clock, label: "Upcoming Events", href: "/upcoming" },
];

const recentCharts = [
  { name: "Lunar Eclipse - Dec 2024", date: "2 days ago" },
  { name: "Nakshatra Chart - Rohini", date: "5 days ago" },
  { name: "Jupiter Transit Analysis", date: "1 week ago" },
];

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-16 bottom-0 z-40 flex flex-col glass-dark border-r border-white/10 transition-all duration-300",
          isOpen ? "w-64" : "w-16"
        )}
      >
        {/* Toggle Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="absolute -right-3 top-6 w-6 h-6 rounded-full bg-background-charcoal border border-white/10 hover:bg-cosmic-purple/30"
        >
          {isOpen ? (
            <ChevronLeft className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </Button>

        {/* Quick Access */}
        <div className="flex-1 overflow-y-auto py-4 px-2">
          <div className={cn("mb-6", !isOpen && "px-1")}>
            {isOpen && (
              <h3 className="px-3 mb-2 text-xs font-semibold text-ghost-white/40 uppercase tracking-wider">
                Quick Access
              </h3>
            )}
            <nav className="space-y-1">
              {quickAccessItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "sidebar-item",
                      isActive && "active",
                      !isOpen && "justify-center px-2"
                    )}
                    title={!isOpen ? item.label : undefined}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {isOpen && <span>{item.label}</span>}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Recent Charts */}
          {isOpen && (
            <div className="mb-6">
              <h3 className="px-3 mb-2 text-xs font-semibold text-ghost-white/40 uppercase tracking-wider">
                Recent Charts
              </h3>
              <div className="space-y-1">
                {recentCharts.map((chart, index) => (
                  <button
                    key={index}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5 transition-colors group"
                  >
                    <div className="flex items-start gap-2">
                      <FileText className="w-4 h-4 mt-0.5 text-ghost-white/40 group-hover:text-cosmic-purple" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-ghost-white/80 truncate group-hover:text-ghost-white">
                          {chart.name}
                        </p>
                        <p className="text-xs text-ghost-white/40">
                          {chart.date}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Help & Docs Section */}
        <div className="p-2 border-t border-white/10 space-y-1">
          <Link
            href="/docs"
            className={cn(
              "sidebar-item",
              pathname === "/docs" && "active",
              !isOpen && "justify-center px-2"
            )}
            title={!isOpen ? "Documentation" : undefined}
          >
            <FileText className="w-5 h-5 flex-shrink-0" />
            {isOpen && <span>Documentation</span>}
          </Link>
          <Link
            href="/help"
            className={cn(
              "sidebar-item",
              pathname === "/help" && "active",
              !isOpen && "justify-center px-2"
            )}
            title={!isOpen ? "Help & Tutorials" : undefined}
          >
            <HelpCircle className="w-5 h-5 flex-shrink-0" />
            {isOpen && <span>Help & Tutorials</span>}
          </Link>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={onToggle}
        />
      )}
    </>
  );
}
