import type { ReactElement } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { GameLayout } from './ui/GameLayout'
import { HomePage } from './ui/HomePage'
import { GamePage } from './ui/GamePage'
import { GameResultPage } from './ui/GameResultPage'

export function AppRouter(): ReactElement {
  return (
    <BrowserRouter>
      <GameLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/game/:id" element={<GamePage />} />
          <Route path="/result/:id" element={<GameResultPage />} />
        </Routes>
      </GameLayout>
    </BrowserRouter>
  )
}

