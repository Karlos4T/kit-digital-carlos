'use client'

import React from 'react'

import { OPEN_COOKIE_BANNER_EVENT } from '.'

export const ManageCookiesButton: React.FC<{ className?: string; label: string }> = ({
  className,
  label,
}) => (
  <button
    className={className}
    onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_BANNER_EVENT))}
    type="button"
  >
    {label}
  </button>
)
