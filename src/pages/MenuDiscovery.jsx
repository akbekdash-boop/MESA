import React, { useState, useRef } from 'react'
import { MENU_ITEMS, MENU_CATEGORIES, DIETARY_TAGS } from '../data/menu'

const DRINK_SUBCATEGORIES = ['Non-Alcoholic', 'Hot', 'Alcoholic']

const FOOD_EMOJIS = {
  'Dips': '🫙',
  'Salads': '🥗',
  'Pastries': '🥐',
  'Fatteh': '🍲',
  'Mesa': '🍽️',
  'Main Dish': '🥩',
  'Sandwiches': '🥙',
  'Drinks': '🥤',
}

// Warm-tinted placeholder image
function FoodPlaceholder({ category }) {
  const emoji = FOOD_EMOJIS[category] || '🍴'
  return (
    <div className="w-full h-32 rounded-xl bg-gradient-to-br from-mesa-cream to-amber-100 flex items-center justify-center text-4xl">
      <span role="img" aria-label={category}>{emoji}</span>
    </div>
  )
}

function DietaryTag({ tagKey }) {
  const tag = DIETARY_TAGS[tagKey]
  if (!tag) return null
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-dm font-medium ${tag.color}`}>
      {tag.label}
    </span>
  )
}

function MenuItemCard({ item }) {
  const pts = Math.round(item.price)
  return (
    <div className="bg-white rounded-2xl shadow-mesa overflow-hidden mb-3">
      <FoodPlaceholder category={item.category} />
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-playfair font-semibold text-mesa-navy text-base leading-tight">{item.name}</h3>
          <span className="font-dm font-bold text-mesa-navy text-base flex-shrink-0">€{item.price % 1 === 0 ? item.price : item.price.toFixed(1)}</span>
        </div>
        <p className="font-dm text-xs text-gray-500 mt-1.5 leading-relaxed">{item.description}</p>
        {item.subcategory && (
          <p className="font-dm text-xs text-gray-400 mt-1 italic">{item.subcategory}</p>
        )}
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {item.tags.map(tag => <DietaryTag key={tag} tagKey={tag} />)}
          </div>
        )}
        <p className="font-dm text-xs text-mesa-coral mt-3 font-medium">
          Earn {pts} pts with Tawlet Rewards
        </p>
      </div>
    </div>
  )
}

function CategoryTab({ label, isActive, onClick }) {
  const emoji = FOOD_EMOJIS[label] || '🍴'
  return (
    <button
      onClick={onClick}
      className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full font-dm font-medium text-sm transition-all active:scale-95 ${
        isActive
          ? 'bg-mesa-coral text-white shadow-mesa-card'
          : 'bg-white text-gray-600'
      }`}
    >
      <span className="text-base">{emoji}</span>
      {label}
    </button>
  )
}

function DrinkSubsection({ subcategory, items }) {
  if (items.length === 0) return null
  return (
    <div className="mb-2">
      <h3 className="font-playfair italic text-mesa-navy text-base mb-3 pl-1">{subcategory}</h3>
      {items.map(item => <MenuItemCard key={item.id} item={item} />)}
    </div>
  )
}

export default function MenuDiscovery() {
  const [activeCategory, setActiveCategory] = useState('Dips')
  const tabsRef = useRef(null)

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory)

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat)
  }

  return (
    <div className="page-enter flex flex-col h-full">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <h1 className="font-playfair italic text-2xl text-mesa-navy">Our Menu</h1>
        <p className="font-dm text-sm text-gray-500 mt-0.5">Recipes from The Bey Cook's kitchen</p>
      </div>

      {/* Category tabs — sticky */}
      <div className="sticky top-0 z-10 bg-mesa-cream/95 backdrop-blur-sm pb-3 border-b border-mesa-cream">
        <div
          ref={tabsRef}
          className="flex gap-2 overflow-x-auto scrollbar-hide px-5"
        >
          {MENU_CATEGORIES.map(cat => (
            <CategoryTab
              key={cat}
              label={cat}
              isActive={activeCategory === cat}
              onClick={() => handleCategoryChange(cat)}
            />
          ))}
        </div>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto px-5 pt-4 pb-6">
        {activeCategory === 'Drinks' ? (
          <>
            {DRINK_SUBCATEGORIES.map(sub => (
              <DrinkSubsection
                key={sub}
                subcategory={sub}
                items={filteredItems.filter(i => i.subcategory === sub)}
              />
            ))}
          </>
        ) : (
          <>
            {filteredItems.map(item => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </>
        )}

        {filteredItems.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-5xl mb-4">🍽️</span>
            <p className="font-playfair italic text-mesa-navy text-lg">Nothing here yet</p>
            <p className="font-dm text-gray-400 text-sm mt-1">Check back soon</p>
          </div>
        )}
      </div>
    </div>
  )
}
