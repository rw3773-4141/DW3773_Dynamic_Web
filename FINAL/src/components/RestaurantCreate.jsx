import {useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {AREAS} from '../areas'
import {addRestaurant, selectIsAdding} from '../features/restaurantsSlice.js'

const RestaurantCreate = () => {
  const dispatch = useDispatch()
  const [name, setName] = useState('')
  const [area, setArea] = useState('')
  const isSaving = useSelector(selectIsAdding)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!name.trim() || !area || isSaving) return

    const result = await dispatch(addRestaurant({name: name.trim(), area}))
    if (result.type === addRestaurant.fulfilled.type) {
      setName('')
      setArea('')
    }
  }

  return (
    <form className="restaurant-form" onSubmit={handleSubmit}>
      <label className="field name-field">
        <span>Restaurant name</span>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength="100"
          required
          disabled={isSaving}
        />
      </label>
      <label className="field area-field">
        <span>Area</span>
        <select
          value={area}
          onChange={(event) => setArea(event.target.value)}
          required
          disabled={isSaving}
        >
          <option value="">Choose an area</option>
          {AREAS.map((area) => <option key={area} value={area}>{area}</option>)}
        </select>
      </label>
      <button className="primary-button" disabled={isSaving || !name.trim() || !area}>
        {isSaving ? 'Adding...' : 'Add to list'}
      </button>
    </form>
  )
}

export default RestaurantCreate
