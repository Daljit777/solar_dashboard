"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import TVNoise from "@/components/ui/tv-noise"
import type { WidgetData } from "@/types/dashboard"
import Image from "next/image"
import SunIcon from "@/components/icons/sun"
import CloudIcon from "@/components/icons/cloud"
import CloudSunIcon from "@/components/icons/cloud-sun"
import CloudRainIcon from "@/components/icons/cloud-rain"
import { Bullet } from "@/components/ui/bullet"

interface WidgetProps {
  widgetData: WidgetData
}

const getWeatherIcon = (weather: string) => {
  const weatherLower = weather.toLowerCase()
  if (weatherLower.includes("clear")) {
    return SunIcon
  } else if (weatherLower.includes("partly cloudy") || weatherLower.includes("partly")) {
    return CloudSunIcon
  } else if (weatherLower.includes("rain") || weatherLower.includes("shower")) {
    return CloudRainIcon
  } else if (weatherLower.includes("cloudy") || weatherLower.includes("overcast")) {
    return CloudIcon
  }
  return CloudSunIcon // default
}

export default function Widget({ widgetData }: WidgetProps) {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour12: true,
      hour: "numeric",
      minute: "2-digit",
    })
  }

  const formatDate = (date: Date) => {
    const dayOfWeek = date.toLocaleDateString("en-US", {
      weekday: "long",
    })
    const restOfDate = date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    return { dayOfWeek, restOfDate }
  }

  const dateInfo = formatDate(currentTime)
  const WeatherIcon = getWeatherIcon(widgetData.weather)

  return (
    <div className="space-y-4">
      {/* Enhanced Weather Card - More Prominent */}
      <Card className="w-full relative overflow-hidden">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Bullet />
            WEATHER CONDITIONS
          </CardTitle>
        </CardHeader>
        <CardContent className="bg-accent/30 relative">
          <TVNoise opacity={0.2} intensity={0.15} speed={30} />

          <div className="relative z-20 space-y-4">
            {/* Main Weather Display */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <WeatherIcon className="size-12 text-primary" />
                <div>
                  <div className="text-3xl font-display">{widgetData.temperature}</div>
                  <div className="text-sm text-muted-foreground uppercase">{widgetData.weather}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium">{widgetData.location}</div>
                <Badge variant="secondary" className="bg-accent mt-1">
                  {widgetData.timezone}
                </Badge>
              </div>
            </div>

            {/* Solar-Specific Weather Info */}
            {widgetData.solarConditions && (
              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border/50">
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground uppercase">Solar Conditions</div>
                  <div className="text-sm font-medium">{widgetData.solarConditions}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground uppercase">UV Index</div>
                  <div className="text-sm font-medium">{widgetData.uvIndex}</div>
                </div>
              </div>
            )}

            {/* Sun Times */}
            {widgetData.sunriseTime && widgetData.sunsetTime && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground uppercase">Sunrise</div>
                  <div className="text-sm font-medium">{widgetData.sunriseTime}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground uppercase">Sunset</div>
                  <div className="text-sm font-medium">{widgetData.sunsetTime}</div>
                </div>
              </div>
            )}
          </div>

          <div className="absolute inset-0 -z-[1] opacity-30">
            <Image
              src="/assets/pc_blueprint.gif"
              alt="background"
              width={250}
              height={250}
              className="size-full object-contain"
            />
          </div>
        </CardContent>
      </Card>

      {/* Time Display Card */}
      <Card className="w-full aspect-[2.5] relative overflow-hidden">
        <TVNoise opacity={0.3} intensity={0.2} speed={40} />
        <CardContent className="bg-accent/30 flex-1 flex flex-col justify-between text-sm font-medium uppercase relative z-20">
          <div className="flex justify-between items-center">
            <span className="opacity-50">{dateInfo.dayOfWeek}</span>
            <span>{dateInfo.restOfDate}</span>
          </div>
          <div className="text-center">
            <div className="text-4xl font-display" suppressHydrationWarning>
              {formatTime(currentTime)}
            </div>
          </div>
          <div className="flex justify-center">
            <Badge variant="secondary" className="bg-accent">
              LIVE TIME
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
