import React from "react";
import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
  showText = true,
  inverted = false,
  subtitle,
}: {
  className?: string;
  showText?: boolean;
  inverted?: boolean;
  subtitle?: string;
}) {
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          width="40"
          height="40"
          rx="11"
          fill={inverted ? "#2563EB" : "#14213D"}
        />
        <path
          d="M9 14.5C9 13.6716 9.67157 13 10.5 13H17C18.6569 13 20 14.3431 20 16V28C19.2 26.9 18 26.2 16.5 26.2H10.5C9.67157 26.2 9 25.5284 9 24.7V14.5Z"
          fill={inverted ? "#FFFFFF" : "#2563EB"}
        />
        <path
          d="M31 14.5C31 13.6716 30.3284 13 29.5 13H23C21.3431 13 20 14.3431 20 16V28C20.8 26.9 22 26.2 23.5 26.2H29.5C30.3284 26.2 31 25.5284 31 24.7V14.5Z"
          fill="#16A34A"
        />
        <circle cx="20" cy="10.2" r="2.8" fill="#F4B942" />
        <path
          d="M14 30H26"
          stroke="#F4B942"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "text-lg font-extrabold tracking-tight",
              inverted ? "text-white" : "text-[#14213D]"
            )}
          >
            Vidya <span className="text-[#2563EB]">Mitra</span>
          </span>
          {subtitle && (
            <span
              className={cn(
                "text-[10px] font-medium mt-0.5",
                inverted ? "text-slate-300" : "text-slate-500"
              )}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
