import {useState} from 'react'
import {useSelector} from 'react-redux'
import RestaurantCreate from '../components/RestaurantCreate.jsx'
import RestaurantList from '../components/RestaurantList.jsx'
import {AREAS} from '../areas.js'
import {selectError, selectRestaurants} from '../features/restaurantsSlice.js'

const MyList = () => {
  const restaurants = useSelector(selectRestaurants)
  const error = useSelector(selectError)
  const [statusFilter, setStatusFilter] = useState('all')
  const [areaFilter, setAreaFilter] = useState('all')

  const visibleRestaurants = restaurants.filter((restaurant) => {
    const matchesStatus = statusFilter === 'all' ||
      (statusFilter === 'visited' ? restaurant.visited : !restaurant.visited)
    const matchesArea = areaFilter === 'all' || restaurant.area === areaFilter
    return matchesStatus && matchesArea
  })

  return (
    <>
      <section className="panel" aria-labelledby="add-heading">
        <div className="section-heading">
          <h2 id="add-heading">Add a place</h2>
        </div>
        <RestaurantCreate />
      </section>

      <section className="panel" aria-labelledby="list-heading">
        <div className="section-heading list-title-row">
          <h2 id="list-heading">My List</h2>
          <span className="total-count">{restaurants.length} {restaurants.length === 1 ? 'place' : 'places'}</span>
        </div>

        <div className="filters">
          <div className="status-filters" role="group" aria-label="Filter by visit status">
            {[
              {value: 'all', label: 'All'},
              {value: 'to-try', label: 'To try'},
              {value: 'visited', label: 'Visited'},
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setStatusFilter(option.value)}
                aria-pressed={statusFilter === option.value}
                className={statusFilter === option.value ? 'selected-filter' : ''}
              >{option.label}</button>
            ))}
          </div>
          <label className="area-filter">
            <span>Area</span>
            <select value={areaFilter} onChange={(event) => setAreaFilter(event.target.value)}>
              <option value="all">All areas</option>
              {AREAS.map((area) => <option key={area} value={area}>{area}</option>)}
            </select>
          </label>
        </div>

        {restaurants.length === 0 && !error && (
          <p className="state-message">Add a restaurant to start your list.</p>
        )}
        {restaurants.length > 0 && visibleRestaurants.length === 0 && (
          <p className="state-message">No restaurants match these filters.</p>
        )}
        {visibleRestaurants.length > 0 && <RestaurantList restaurants={visibleRestaurants} />}
      </section>
    </>
  )
}

export default MyList
