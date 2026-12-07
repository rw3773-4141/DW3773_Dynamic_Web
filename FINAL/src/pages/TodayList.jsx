import {useSelector} from 'react-redux'
import RestaurantList from '../components/RestaurantList.jsx'
import {selectRestaurants} from '../features/restaurantsSlice.js'

const TodayList = () => {
  const restaurants = useSelector(selectRestaurants)
  const plannedRestaurants = restaurants.filter((restaurant) => restaurant.shortlisted)

  return (
    <section className="panel" aria-labelledby="today-heading">
      <div className="section-heading">
        <h2 id="today-heading">Today’s List</h2>
      </div>
      {plannedRestaurants.length > 0 ? (
        <RestaurantList restaurants={plannedRestaurants} todayOnly />
      ) : (
        <p className="state-message">Add a restaurant from My List to plan where to eat today.</p>
      )}
    </section>
  )
}

export default TodayList
