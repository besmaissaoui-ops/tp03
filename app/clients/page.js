"use client"
import React from 'react'
import ClientList from '../components/ClientList'
import Calculator from '../components/Calculator'

export default function page() {
  return (
    <div>
        <h1 className="text-center text-3xl">Liste des Clients</h1>
        <ClientList/>
        <Calculator/>
    </div>
  )
}
