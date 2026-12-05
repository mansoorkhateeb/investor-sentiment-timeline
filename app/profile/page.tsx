"use client"

import type React from "react"

import { useState } from "react"
import { User, Camera, Save, LogOut, Shield, CreditCard, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"
import mockData from "@/data/mock.json"

interface UserProfile {
  displayName: string
  email: string
  avatar: string
  selectedIndustries: string[]
  subscriptionPlan: "free" | "pro" | "enterprise"
  notifications: {
    email: boolean
    push: boolean
    sentiment: boolean
  }
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>({
    displayName: "John Doe",
    email: "john.doe@example.com",
    avatar: "/placeholder.svg?height=100&width=100",
    selectedIndustries: ["tech", "healthcare"],
    subscriptionPlan: "pro",
    notifications: {
      email: true,
      push: false,
      sentiment: true,
    },
  })

  const [isEditing, setIsEditing] = useState(false)
  const [tempProfile, setTempProfile] = useState(profile)

  const handleSave = () => {
    setProfile(tempProfile)
    setIsEditing(false)
    // TODO: Save to backend
    console.log("Profile saved:", tempProfile)
  }

  const handleCancel = () => {
    setTempProfile(profile)
    setIsEditing(false)
  }

  const toggleIndustry = (industryId: string) => {
    setTempProfile((prev) => ({
      ...prev,
      selectedIndustries: prev.selectedIndustries.includes(industryId)
        ? prev.selectedIndustries.filter((id) => id !== industryId)
        : [...prev.selectedIndustries, industryId],
    }))
  }

  const handleAvatarUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // In a real app, you would upload to a service
      const reader = new FileReader()
      reader.onload = (e) => {
        setTempProfile((prev) => ({
          ...prev,
          avatar: e.target?.result as string,
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-primary-text">Profile Settings</h1>
            <p className="text-primary-text/70 mt-1">Manage your account preferences and subscription</p>
          </div>

          <div className="flex items-center space-x-3">
            {isEditing ? (
              <>
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 text-primary-text/70 hover:text-primary-text transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-primary-accent text-primary-text rounded-md hover:bg-primary-accent/80 transition-colors"
                >
                  <Save className="h-4 w-4" />
                  <span>Save Changes</span>
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-primary-panel border border-primary-accent/20 text-primary-text rounded-md hover:bg-primary-accent/20 transition-colors"
              >
                Edit Profile
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-6">
              <h3 className="text-lg font-semibold text-primary-text mb-4">Basic Information</h3>

              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-20 h-20 bg-primary-accent rounded-full flex items-center justify-center overflow-hidden">
                      {tempProfile.avatar ? (
                        <img
                          src={tempProfile.avatar || "/placeholder.svg"}
                          alt="Avatar"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="h-8 w-8 text-primary-text" />
                      )}
                    </div>
                    {isEditing && (
                      <label className="absolute bottom-0 right-0 p-1 bg-primary-accent rounded-full cursor-pointer hover:bg-primary-accent/80 transition-colors">
                        <Camera className="h-3 w-3 text-primary-text" />
                        <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
                      </label>
                    )}
                  </div>

                  <div className="flex-1">
                    <label className="block text-sm font-medium text-primary-text/70 mb-1">Display Name</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={tempProfile.displayName}
                        onChange={(e) => setTempProfile((prev) => ({ ...prev, displayName: e.target.value }))}
                        className="w-full px-3 py-2 bg-primary-dark border border-primary-accent/30 rounded-md text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-accent focus:border-transparent"
                      />
                    ) : (
                      <p className="text-primary-text">{profile.displayName}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary-text/70 mb-1">Email Address</label>
                  <p className="text-primary-text/70">{profile.email}</p>
                  <p className="text-xs text-primary-text/50 mt-1">
                    {/* TODO: Add Clerk email management */}
                    Contact support to change your email address
                  </p>
                </div>
              </div>
            </div>

            {/* Industry Preferences */}
            <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-6">
              <h3 className="text-lg font-semibold text-primary-text mb-4">Industry Interests</h3>
              <p className="text-sm text-primary-text/70 mb-4">
                Select industries you're interested in to personalize your news feed
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {mockData.industries.map((industry) => {
                  const isSelected = tempProfile.selectedIndustries.includes(industry.id)
                  return (
                    <button
                      key={industry.id}
                      onClick={() => isEditing && toggleIndustry(industry.id)}
                      disabled={!isEditing}
                      className={cn(
                        "flex items-center space-x-2 p-3 rounded-lg border transition-colors",
                        isSelected
                          ? "bg-primary-accent/20 border-primary-accent text-primary-text"
                          : "bg-primary-dark border-primary-accent/30 text-primary-text/70 hover:text-primary-text hover:border-primary-accent/50",
                        !isEditing && "cursor-default",
                        isEditing && "cursor-pointer",
                      )}
                    >
                      <span className="text-lg">{industry.icon}</span>
                      <span className="text-sm font-medium">{industry.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Notification Settings */}
            <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-6">
              <h3 className="text-lg font-semibold text-primary-text mb-4">Notification Preferences</h3>

              <div className="space-y-4">
                {[
                  { key: "email", label: "Email Notifications", description: "Receive updates via email" },
                  { key: "push", label: "Push Notifications", description: "Browser push notifications" },
                  {
                    key: "sentiment",
                    label: "Sentiment Alerts",
                    description: "Get notified of significant sentiment changes",
                  },
                ].map((setting) => (
                  <div key={setting.key} className="flex items-center justify-between">
                    <div>
                      <p className="text-primary-text font-medium">{setting.label}</p>
                      <p className="text-sm text-primary-text/70">{setting.description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={tempProfile.notifications[setting.key as keyof typeof tempProfile.notifications]}
                        onChange={(e) =>
                          isEditing &&
                          setTempProfile((prev) => ({
                            ...prev,
                            notifications: {
                              ...prev.notifications,
                              [setting.key]: e.target.checked,
                            },
                          }))
                        }
                        disabled={!isEditing}
                        className="sr-only"
                      />
                      <div
                        className={cn(
                          "w-11 h-6 rounded-full transition-colors",
                          tempProfile.notifications[setting.key as keyof typeof tempProfile.notifications]
                            ? "bg-primary-accent"
                            : "bg-primary-dark border border-primary-accent/30",
                        )}
                      >
                        <div
                          className={cn(
                            "w-5 h-5 bg-white rounded-full shadow-md transform transition-transform",
                            tempProfile.notifications[setting.key as keyof typeof tempProfile.notifications]
                              ? "translate-x-5"
                              : "translate-x-0.5",
                          )}
                        />
                      </div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Subscription */}
            <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-6">
              <div className="flex items-center space-x-2 mb-4">
                <CreditCard className="h-5 w-5 text-primary-text/70" />
                <h3 className="text-lg font-semibold text-primary-text">Subscription</h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-primary-text/70">Current Plan</span>
                  <span className="px-2 py-1 bg-primary-accent/20 text-primary-accent text-sm font-medium rounded-full capitalize">
                    {profile.subscriptionPlan}
                  </span>
                </div>

                <button className="w-full px-4 py-2 bg-primary-accent text-primary-text rounded-md hover:bg-primary-accent/80 transition-colors">
                  Manage Subscription
                </button>
              </div>
            </div>

            {/* Security */}
            <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="h-5 w-5 text-primary-text/70" />
                <h3 className="text-lg font-semibold text-primary-text">Security</h3>
              </div>

              <div className="space-y-3">
                <button className="w-full px-4 py-2 bg-primary-dark border border-primary-accent/30 text-primary-text rounded-md hover:bg-primary-accent/20 transition-colors">
                  Change Password
                </button>

                <button className="w-full px-4 py-2 bg-primary-dark border border-primary-accent/30 text-primary-text rounded-md hover:bg-primary-accent/20 transition-colors">
                  Two-Factor Auth
                </button>
              </div>
            </div>

            {/* Account Actions */}
            <div className="bg-primary-panel rounded-lg border border-primary-accent/20 p-6">
              <h3 className="text-lg font-semibold text-primary-text mb-4">Account Actions</h3>

              <div className="space-y-3">
                <button className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2 bg-primary-dark border border-primary-accent/30 text-primary-text rounded-md hover:bg-primary-accent/20 transition-colors">
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </button>

                <button className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2 bg-sentiment-negative/20 border border-sentiment-negative/30 text-sentiment-negative rounded-md hover:bg-sentiment-negative/30 transition-colors">
                  <Trash2 className="h-4 w-4" />
                  <span>Delete Account</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
