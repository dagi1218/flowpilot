"use client"


import { useEffect, useState } from "react"

type Stats={
     revenue: string
  users: string
  projects: string
  conversion: string
}


export default function LiveStats() {
    const[stats,setStats]=useState<Stats | null>(null)

    const[loading,setLoading]=useState(true)

    useEffect(()=>{
        async function fetchStats(){
            const res=await fetch('/api/stats')
            const data=await res.json()
            setStats(data)
            setLoading(false)
        }
        fetchStats()
    },[])

    if (loading) {
    return (
      <p className="text-gray-500">
        Loading live stats...
      </p>
    )
  }
  
   return (
    <div className="rounded-2xl bg-white p-6 shadow mt-8">
      <h2 className="text-xl font-bold mb-4">
        Live API Data
      </h2>

      <div className="space-y-2">
        <p>Revenue: {stats?.revenue}</p>
        <p>Users: {stats?.users}</p>
        <p>Projects: {stats?.projects}</p>
        <p>Conversion: {stats?.conversion}</p>
      </div>
    </div>
  )

}