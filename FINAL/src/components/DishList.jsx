import {useState} from 'react'

const DishList = ({savedDishes, onChange, isSaving}) => {
  const [dish, setDish] = useState('')
  // Older restaurants can have a single dish saved as text.
  const dishes = Array.isArray(savedDishes) ? savedDishes : [savedDishes].filter(Boolean)
  const newDish = dish.trim()
  const canAdd = newDish && !dishes.includes(newDish) && !isSaving

  const handleAdd = async (event) => {
    event.preventDefault()
    if (!canAdd) return

    if (await onChange([...dishes, newDish])) setDish('')
  }

  const handleRemove = (index) => {
    onChange(dishes.filter((_, dishIndex) => dishIndex !== index))
  }

  return (
    <section className="dishes" aria-label="Dishes to try">
      <p className="dishes-title">Dishes to try</p>
      {dishes.length > 0 ? (
        <ul className="dish-list">
          {dishes.map((savedDish, index) => (
            <li key={savedDish}>
              <span>{savedDish}</span>
              {onChange && (
                <button
                  type="button"
                  className="text-button"
                  aria-label={`Remove ${savedDish}`}
                  disabled={isSaving}
                  onClick={() => handleRemove(index)}
                >Remove</button>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="no-dishes">No dishes saved yet.</p>
      )}

      {onChange && (
        <form className="dish-form" onSubmit={handleAdd}>
          <label className="field">
            <span>New dish</span>
            <input value={dish} onChange={(event) => setDish(event.target.value)} disabled={isSaving} />
          </label>
          <button className="dish-save" disabled={!canAdd}>Add dish</button>
        </form>
      )}
    </section>
  )
}

export default DishList
