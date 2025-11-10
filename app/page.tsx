'use client'

import { useState } from 'react'
import styles from './page.module.css'

interface World {
  id: string
  name: string
  description: string
  color: string
  icon: string
}

const worlds: World[] = [
  {
    id: 'castor',
    name: 'Castor',
    description: 'The mortal twin, realm of courage and warriors. A world of crystalline mountains and eternal battles fought with honor.',
    color: '#4a9eff',
    icon: '⚔️'
  },
  {
    id: 'pollux',
    name: 'Pollux',
    description: 'The immortal twin, domain of wisdom and scholars. Floating libraries drift through golden clouds of ancient knowledge.',
    color: '#ffa94a',
    icon: '📚'
  },
  {
    id: 'alhena',
    name: 'Alhena',
    description: 'The branded mark, a mystical nexus between dimensions. Swirling portals of light connect all the Gemini worlds.',
    color: '#ff4a9e',
    icon: '🌀'
  },
  {
    id: 'mebsuta',
    name: 'Mebsuta',
    description: 'The outstretched paw, world of beasts and nature. Bioluminescent forests teem with creatures of legend.',
    color: '#4aff9e',
    icon: '🦁'
  },
  {
    id: 'mekbuda',
    name: 'Mekbuda',
    description: 'The contracted paw, realm of meditation and inner peace. Tranquil gardens float in a sea of stars.',
    color: '#9e4aff',
    icon: '🧘'
  },
  {
    id: 'wasat',
    name: 'Wasat',
    description: 'The middle, the heart of all Gemini worlds. A massive celestial city where all paths converge.',
    color: '#ffff4a',
    icon: '🏛️'
  }
]

export default function Home() {
  const [selectedWorld, setSelectedWorld] = useState<World | null>(null)
  const [hoveredWorld, setHoveredWorld] = useState<string | null>(null)

  return (
    <main className={styles.main}>
      <div className={styles.stars}>
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className={styles.star}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className={styles.constellation}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className={styles.constellationLine}
            style={{
              transform: `rotate(${i * 60}deg)`,
              opacity: hoveredWorld ? 0.3 : 0.2
            }}
          />
        ))}
      </div>

      <header className={styles.header}>
        <h1 className={styles.title}>
          <span className={styles.gemini}>♊</span>
          Gemini Worlds
        </h1>
        <p className={styles.subtitle}>
          Explore the Six Celestial Realms of the Twin Constellation
        </p>
      </header>

      <div className={styles.worlds}>
        {worlds.map((world, index) => (
          <div
            key={world.id}
            className={`${styles.worldCard} ${
              selectedWorld?.id === world.id ? styles.selected : ''
            } ${hoveredWorld === world.id ? styles.hovered : ''}`}
            onClick={() => setSelectedWorld(world)}
            onMouseEnter={() => setHoveredWorld(world.id)}
            onMouseLeave={() => setHoveredWorld(null)}
            style={{
              animationDelay: `${index * 0.1}s`,
              borderColor: world.color,
              boxShadow: selectedWorld?.id === world.id
                ? `0 0 40px ${world.color}`
                : hoveredWorld === world.id
                ? `0 0 20px ${world.color}`
                : 'none'
            }}
          >
            <div
              className={styles.worldIcon}
              style={{
                background: `radial-gradient(circle, ${world.color}44, transparent)`
              }}
            >
              {world.icon}
            </div>
            <h2 className={styles.worldName} style={{ color: world.color }}>
              {world.name}
            </h2>
            <p className={styles.worldDescription}>{world.description}</p>
          </div>
        ))}
      </div>

      {selectedWorld && (
        <div className={styles.modal} onClick={() => setSelectedWorld(null)}>
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
            style={{
              borderColor: selectedWorld.color,
              boxShadow: `0 0 60px ${selectedWorld.color}66`
            }}
          >
            <button
              className={styles.closeButton}
              onClick={() => setSelectedWorld(null)}
            >
              ✕
            </button>
            <div
              className={styles.modalIcon}
              style={{
                background: `radial-gradient(circle, ${selectedWorld.color}66, transparent)`
              }}
            >
              {selectedWorld.icon}
            </div>
            <h2 className={styles.modalTitle} style={{ color: selectedWorld.color }}>
              {selectedWorld.name}
            </h2>
            <p className={styles.modalDescription}>{selectedWorld.description}</p>
            <div className={styles.modalDetails}>
              <h3 style={{ color: selectedWorld.color }}>Realm Attributes</h3>
              <ul>
                <li>
                  <strong>Essence:</strong> {selectedWorld.color.toUpperCase()}
                </li>
                <li>
                  <strong>Portal Status:</strong> Active
                </li>
                <li>
                  <strong>Visitors:</strong> {Math.floor(Math.random() * 10000 + 1000)}
                </li>
                <li>
                  <strong>Mystery Level:</strong> {Math.floor(Math.random() * 100)}%
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      <footer className={styles.footer}>
        <p>✨ Navigate the cosmos • Discover the mysteries • Embrace duality ✨</p>
      </footer>
    </main>
  )
}
