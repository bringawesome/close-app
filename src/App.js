import { Fragment, memo, useCallback, useMemo, useState } from 'react';

import './App.css';

const sizes = ['tiny', 'small', 'medium', 'large', 'huge'];
const colors = ['navy', 'blue', 'aqua', 'teal', 'olive', 'green', 'lime', 'yellow', 'orange', 'red', 'maroon', 'fuchsia', 'purple', 'silver', 'gray', 'black'];
const fruits = ['apple', 'banana', 'watermelon', 'orange', 'peach', 'tangerine', 'pear', 'kiwi', 'mango', 'pineapple'];

const items = sizes.reduce(
  (items, size) => [
    ...items,
    ...fruits.reduce(
      (acc, fruit) => [
        ...acc,
        ...colors.reduce(
          (acc, color) => [
            ...acc,
            {
              name: `${size} ${color} ${fruit}`,
              color,
            },
          ],
          [],
        ),
      ],
      [],
    ),
  ],
  [],
);

const ListItem = memo(function ListItem({ item, isSelected, onToggle }) {
  const onClick = useCallback(() => {
    onToggle(item.name);
  }, [item.name, onToggle]);

  const onKeyDown = useCallback(
    e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onToggle(item.name);
      }
    },
    [item.name, onToggle],
  );

  return (
    <li
      className={`List__item List__item--${item.color} ${isSelected ? 'List__item--selected' : ''}`}
      onClick={onClick}
      onKeyDown={onKeyDown}
      tabIndex={0}
      role="button"
      aria-pressed={isSelected}
    >
      {item.name}
    </li>
  );
});

function App() {
  const [selectedNames, setSelectedNames] = useState(() => new Set());

  const toggleSelected = useCallback(name => {
    setSelectedNames(prev => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  }, []);

  const selectedList = useMemo(() => Array.from(selectedNames), [selectedNames]);

  return (
    <Fragment>
      <div className="SelectedBar">
        <div className="SelectedBar__label">Selected</div>
        <div className="SelectedBar__value">
          {selectedList.length ? selectedList.join(', ') : 'None'}
        </div>
      </div>
      <ul className="List">
        {items.map(item => (
          <ListItem
            key={item.name}
            item={item}
            isSelected={selectedNames.has(item.name)}
            onToggle={toggleSelected}
          />
        ))}
      </ul>
    </Fragment>
  );
}

export default App;
