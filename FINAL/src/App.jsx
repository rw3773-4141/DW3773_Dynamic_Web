import {useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {Link, Route, Routes} from 'react-router-dom'
import {loadRestaurants, selectError, selectIsLoading, selectRestaurants} from './features/restaurantsSlice.js'
import MyList from './pages/MyList.jsx'
import RestaurantDetails from './pages/RestaurantDetails.jsx'
import TodayList from './pages/TodayList.jsx'

const ListNavigation = ({current}) => (
  <nav className="list-switcher" aria-label="Restaurant lists">
    <p>Restaurant lists</p>
    <div className="list-tabs">
      <Link to="/" aria-current={current === 'all' ? 'page' : undefined}>My List</Link>
      <Link to="/today" aria-current={current === 'today' ? 'page' : undefined}>Today’s List</Link>
    </div>
  </nav>
)

const App = () => {
  const dispatch = useDispatch()
  const restaurants = useSelector(selectRestaurants)
  const isLoading = useSelector(selectIsLoading)
  const error = useSelector(selectError)

  useEffect(() => {
    dispatch(loadRestaurants())
  }, [dispatch])

  const visitedCount = restaurants.filter((restaurant) => restaurant.visited).length
  const toTryCount = restaurants.length - visitedCount
  const countUnavailable = isLoading || Boolean(error && restaurants.length === 0)

  return (
    <main className="app-shell">
      <header className="hero">
        <div className="hero-copy">
          <h1>Places to Eat</h1>
          <p className="intro">Save NYC restaurants and plan where to eat today.</p>
        </div>
        <div className="hero-stats" aria-label="Restaurant counts">
          <div><strong>{countUnavailable ? '—' : toTryCount}</strong><span>to try</span></div>
          <div><strong>{countUnavailable ? '—' : visitedCount}</strong><span>visited</span></div>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<ListNavigation current="all" />} />
        <Route path="/today" element={<ListNavigation current="today" />} />
        <Route path="/shortlist" element={<ListNavigation current="today" />} />
        <Route path="*" element={<ListNavigation />} />
      </Routes>

      {error && <p role="alert" className="state-message error-message">{error}</p>}
      {isLoading ? (
        <p role="status" className="state-message">Loading your restaurants...</p>
      ) : (
        <Routes>
          <Route path="/" element={<MyList />} />
          <Route path="/today" element={<TodayList />} />
          <Route path="/shortlist" element={<TodayList />} />
          {restaurants.map((restaurant) => (
            <Route
              key={restaurant.id}
              path={`/restaurants/${restaurant.id}`}
              element={<RestaurantDetails key={restaurant.id} restaurant={restaurant} />}
            />
          ))}
          <Route path="*" element={<p className="state-message">This restaurant could not be found. <Link to="/">Back to My List</Link>.</p>} />
        </Routes>
      )}
    </main>
  )
}

export default App
