# Swizzle AI Mental Health App - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Calm, Headspace, and modern healthcare platforms with emphasis on accessibility and therapeutic design principles.

## Core Design Principles
- **Therapeutic Calm**: Visual design supports mental well-being through gentle, non-stimulating aesthetics
- **Cultural Sensitivity**: Design respects Jammu & Kashmir cultural context with appropriate color choices
- **Accessibility First**: High contrast ratios, clear typography, and intuitive navigation for all users
- **Trust & Privacy**: Professional medical-grade visual hierarchy that conveys safety

## Color Palette

### Light Mode
- **Primary Brand**: 200 50% 65% (soft teal-blue for trust and calm)
- **Secondary**: 160 40% 70% (muted sage green for healing)
- **Accent**: 320 30% 75% (gentle rose for warmth - used sparingly)
- **Background**: 210 20% 98% (off-white with subtle blue undertone)
- **Surface**: 0 0% 100% (pure white for cards/modals)
- **Text Primary**: 220 20% 20% (dark blue-gray)
- **Text Secondary**: 220 15% 45% (medium blue-gray)

### Dark Mode
- **Primary Brand**: 200 40% 45% (deeper teal for dark backgrounds)
- **Secondary**: 160 30% 40% (muted dark sage)
- **Background**: 220 25% 8% (very dark blue-gray)
- **Surface**: 220 20% 12% (slightly lighter dark surface)
- **Text Primary**: 210 15% 90% (light blue-gray)

### Severity-Based Colors
- **Minimal**: 120 30% 70% (soft green)
- **Mild**: 60 40% 75% (gentle yellow-green)
- **Moderate**: 30 45% 70% (warm orange)
- **Severe**: 0 35% 65% (muted red - never harsh)

## Typography
- **Primary Font**: Inter (via Google Fonts CDN)
- **Secondary Font**: Poppins (for headings and important UI elements)
- **Font Sizes**: Use Tailwind's type scale (text-sm to text-4xl)
- **Line Height**: Generous spacing (leading-relaxed as default)

## Layout System
**Tailwind Spacing Units**: Primarily use 2, 4, 6, 8, 12, 16 for consistent rhythm
- **Micro spacing**: p-2, m-2 (8px)
- **Component spacing**: p-4, m-4 (16px) 
- **Section spacing**: p-8, m-8 (32px)
- **Large gaps**: gap-12, gap-16 (48px, 64px)

## Component Library

### Cards & Surfaces
- **Border Radius**: rounded-2xl for all major cards
- **Shadows**: Soft, subtle shadows (shadow-lg max)
- **Borders**: 1px solid borders with low opacity for definition

### Buttons
- **Primary**: Filled with primary brand color
- **Secondary**: Outlined with primary color
- **Ghost**: Text-only with hover background
- **CTA Buttons**: Use gentle gradients from primary to secondary colors

### Navigation
- **Clean sidebar navigation** for dashboards
- **Bottom tab navigation** for mobile
- **Breadcrumbs** for deep navigation paths

### Forms & Inputs
- **Large touch targets** (min 44px height)
- **Rounded corners** (rounded-xl)
- **Focus states** with primary color outline
- **Error states** with muted red colors

### Data Visualization
- **Soft, rounded charts** using the severity-based color palette
- **Gentle animations** for data updates
- **Accessible color combinations** for all chart elements

## Therapeutic Gaming UI
- **Playful but calm** visual elements
- **Progress indicators** using soft gradients
- **Achievement badges** with gentle color schemes
- **Non-competitive** visual design language

## Images
No large hero images required. Focus on:
- **Small illustrative icons** for different therapy types
- **Calming background patterns** (very subtle)
- **Avatar placeholders** using geometric patterns in brand colors
- **Resource thumbnails** for videos and exercises

## Responsive Considerations
- **Mobile-first** approach with touch-friendly interactions
- **Collapsible navigation** for smaller screens
- **Readable text sizes** across all devices
- **Adequate spacing** for thumb navigation

## Accessibility Features
- **High contrast mode** support
- **Focus indicators** visible on all interactive elements
- **Screen reader friendly** with proper ARIA labels
- **Keyboard navigation** support throughout
- **Color-blind friendly** palette with sufficient contrast ratios

## Animation Philosophy
- **Minimal and purposeful** animations only
- **Gentle fade transitions** between pages
- **Subtle hover effects** for interactive elements
- **Loading states** with calming progress indicators
- **No jarring or fast movements** that could increase anxiety