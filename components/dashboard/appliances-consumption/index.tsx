"use client"

import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import DashboardCard from "@/components/dashboard/card"
import type { ApplianceConsumption } from "@/types/dashboard"
import { cn } from "@/lib/utils"
import { useState } from "react"
import RefrigeratorIcon from "@/components/icons/refrigerator"
import WashingMachineIcon from "@/components/icons/washing-machine"
import AirConditionerIcon from "@/components/icons/air-conditioner"
import WaterHeaterIcon from "@/components/icons/water-heater"

interface AppliancesConsumptionProps {
  appliances: ApplianceConsumption[]
}

const iconMap = {
  refrigerator: RefrigeratorIcon,
  washing_machine: WashingMachineIcon,
  air_conditioner: AirConditionerIcon,
  water_heater: WaterHeaterIcon,
}

export default function AppliancesConsumption({ appliances: initialAppliances }: AppliancesConsumptionProps) {
  const [appliances, setAppliances] = useState(initialAppliances)

  const handleToggle = (id: number) => {
    setAppliances((prev) =>
      prev.map((appliance) => (appliance.id === id ? { ...appliance, isOn: !appliance.isOn } : appliance)),
    )
  }

  const activeCount = appliances.filter((a) => a.isOn).length
  const totalPowerConsumption = appliances
    .filter((a) => a.isOn)
    .reduce((sum, appliance) => sum + Number.parseFloat(appliance.powerConsumption.replace(/[^\d.]/g, "")), 0)

  return (
    <DashboardCard
      title="APPLIANCES CONSUMPTION"
      intent="default"
      addon={
        <div className="flex items-center gap-2">
          <Badge variant="outline-success">{activeCount} ACTIVE</Badge>
          <Badge variant="outline">{totalPowerConsumption.toFixed(1)}kW</Badge>
        </div>
      }
    >
      <div className="space-y-3">
        {appliances.map((appliance) => {
          const IconComponent = iconMap[appliance.icon as keyof typeof iconMap]

          return (
            <div
              key={appliance.id}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg border transition-all duration-300 hover:shadow-sm",
                appliance.isOn
                  ? "bg-green-50 border-green-200 dark:bg-green-900/10 dark:border-green-800"
                  : "bg-card border-border",
              )}
            >
              <div
                className={cn(
                  "flex items-center justify-center rounded-lg transition-all duration-300",
                  "size-12",
                  appliance.isOn
                    ? "bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {IconComponent && (
                  <IconComponent
                    className={cn("w-6 h-6 transition-all duration-300", appliance.isOn && "animate-pulse")}
                  />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4
                    className={cn(
                      "font-medium text-base transition-colors duration-300",
                      appliance.isOn && "text-green-700 dark:text-green-300",
                    )}
                  >
                    {appliance.name}
                  </h4>
                  <div className="flex items-center gap-2">
                    <Badge variant={appliance.isOn ? "default" : "secondary"} className="text-xs">
                      {appliance.powerConsumption}
                    </Badge>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span>{appliance.location}</span>
                    <span>•</span>
                    <span>{appliance.efficiency}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "text-xs font-medium transition-colors duration-300",
                        appliance.isOn ? "text-green-600 dark:text-green-400" : "text-muted-foreground",
                      )}
                    >
                      {appliance.isOn ? "ON" : "OFF"}
                    </span>
                    <Switch
                      checked={appliance.isOn}
                      onCheckedChange={() => handleToggle(appliance.id)}
                      className={cn(
                        "transition-all duration-300",
                        "data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-gray-200",
                        "dark:data-[state=unchecked]:bg-gray-700",
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </DashboardCard>
  )
}
