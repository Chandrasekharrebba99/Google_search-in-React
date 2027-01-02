import './index.css'

const SuggestionItem = ({suggestionDetails, updateSearchInput, index, active}) => {
  const {suggestion} = suggestionDetails
  return (
    <li
      id={'suggestion-' + index}
      role="option"
      aria-selected={active}
      className="suggestion-item"
      style={active ? {backgroundColor: '#e8f0fe'} : undefined}
      onMouseDown={event => event.preventDefault()}
      onClick={() => updateSearchInput(suggestion)}
    >
      <span className="suggestion-text">{suggestion}</span>
      <img className="arrow" src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png" alt="" />
    </li>
  )
}

export default SuggestionItem
