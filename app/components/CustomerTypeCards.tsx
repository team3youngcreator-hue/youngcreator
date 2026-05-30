"use client";

import { cn } from "@/app/lib/utils";
import type { CustomerProfile, CustomerProfileId } from "@/app/types";

interface CustomerTypeCardsProps {
  profiles: CustomerProfile[];
  selected: CustomerProfileId | null;
  onSelect: (id: CustomerProfileId) => void;
}

export default function CustomerTypeCards({
  profiles,
  selected,
  onSelect,
}: CustomerTypeCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6">
      {profiles.map((profile) => {
        const isSelected = selected === profile.id;
        return (
          <button
            key={profile.id}
            onClick={() => onSelect(profile.id)}
            className={cn(
              "text-left rounded-xl p-5 cursor-pointer transition-all duration-200 relative overflow-hidden",
              "border focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
              isSelected
                ? "border-blue-500"
                : "border-[var(--border)] hover:border-blue-400 hover:-translate-y-0.5"
            )}
            style={{
              background: isSelected ? "var(--blue-3)" : "var(--card)",
            }}
          >
            {/* Top accent bar */}
            <div
              className="absolute top-0 left-0 right-0 h-[3px] transition-all duration-200"
              style={{
                background: isSelected
                  ? "linear-gradient(90deg, var(--navy), var(--blue))"
                  : "var(--border)",
              }}
            />

            {/* Icon */}
            <div
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center mb-3 text-xl",
                isSelected
                  ? "bg-blue-100/60 dark:bg-blue-900/30"
                  : "bg-[var(--surface)]"
              )}
            >
              {profile.icon}
            </div>

            {/* Name */}
            <p
              className="text-sm font-bold mb-1.5"
              style={{ color: "var(--text-1)" }}
            >
              {profile.name}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1">
              {profile.tags.map((tag) => (
                <span
                  key={tag}
                  className={cn(
                    "text-[10px] px-1.5 py-0.5 rounded-full border",
                    isSelected
                      ? "border-blue-300/40 text-[var(--navy-3)]"
                      : "border-[var(--border)] text-[var(--text-3)]"
                  )}
                  style={{
                    background: isSelected
                      ? "rgba(37,99,235,0.08)"
                      : "var(--surface)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </button>
        );
      })}
    </div>
  );
}
