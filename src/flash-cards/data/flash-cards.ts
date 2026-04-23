import type { TagSlug } from './tags'

interface FlashCard {
  id: string
  front: string
  back: string
  tags: TagSlug[]
}

export const flashCards: FlashCard[] = [
  {
    id: '1',
    front: 'Why is React well-suited for building interactive user interfaces?',
    back: 'Because it efficiently updates the UI when state or props change and encourages reusable components.',
    tags: ['react'],
  },
  {
    id: '2',
    front:
      'You see JavaScript expressions inside curly braces in UI code. What feature enables this?',
    back: 'JSX allows embedding JavaScript expressions directly inside markup-like syntax.',
    tags: ['react', 'jsx'],
  },
  {
    id: '3',
    front: 'How does React handle user interactions like clicks or form input?',
    back: 'By using event handlers attached declaratively in JSX.',
    tags: ['react', 'event-handlers', 'jsx'],
  },
  {
    id: '4',
    front: 'Why do React components re-render when state changes?',
    back: 'Because React treats state as reactive data that determines what the UI should look like.',
    tags: ['react', 'hooks'],
  },
  {
    id: '5',
    front: 'Why must JSX elements return a single root node?',
    back: 'Because JSX must compile into a single JavaScript expression; fragments can be used instead of extra DOM nodes.',
    tags: ['react', 'jsx'],
  },
  {
    id: '6',
    front:
      'What React feature allows function components to store changing data?',
    back: 'Hooks, such as useState, enable state management inside function components.',
    tags: ['react', 'hooks'],
  },
  {
    id: '7',
    front: 'Why are event handler names written in camelCase in React?',
    back: 'Because JSX follows JavaScript naming conventions rather than HTML attribute names.',
    tags: ['react', 'jsx', 'event-handlers'],
  },
  {
    id: '8',
    front:
      'How can you prevent an event handler from running immediately during render?',
    back: 'By passing a function reference instead of invoking the function directly.',
    tags: ['react', 'event-handlers'],
  },
  {
    id: '9',
    front: 'Why were Hooks introduced instead of improving class components?',
    back: 'To simplify stateful logic, improve reuse, and reduce complexity caused by classes.',
    tags: ['react', 'hooks'],
  },
  {
    id: '10',
    front: 'How does JSX improve readability when defining event handlers?',
    back: 'It allows event logic to be declared close to the UI elements that trigger it.',
    tags: ['react', 'jsx', 'event-handlers'],
  },
  {
    id: '11',
    front: 'What happens when you update state inside an event handler?',
    back: 'React schedules a re-render so the UI reflects the new state.',
    tags: ['react', 'hooks', 'event-handlers'],
  },
  {
    id: '12',
    front: 'Why should Hooks not be called inside conditionals or loops?',
    back: 'Because React relies on consistent Hook call order to manage state correctly.',
    tags: ['react', 'hooks'],
  },
  {
    id: '13',
    front: 'How is conditional UI rendering commonly achieved in JSX?',
    back: 'By using JavaScript expressions like ternaries or logical operators.',
    tags: ['react', 'jsx'],
  },
  {
    id: '14',
    front: 'How do you pass additional data to an event handler in React?',
    back: 'By wrapping the handler in an arrow function that passes arguments.',
    tags: ['react', 'event-handlers', 'jsx'],
  },
  {
    id: '15',
    front: 'Why is React considered declarative when handling events?',
    back: 'Because you describe which function should handle an event rather than manually wiring DOM listeners.',
    tags: ['react', 'event-handlers'],
  },
  {
    id: '16',
    front: 'What role does JSX play in connecting Hooks and UI?',
    back: 'JSX reflects the current state managed by Hooks, ensuring the UI stays in sync.',
    tags: ['react', 'jsx', 'hooks'],
  },
  {
    id: '17',
    front: 'Why is useState commonly used inside event handlers?',
    back: 'Because user interactions often trigger state changes that update the UI.',
    tags: ['react', 'hooks', 'event-handlers'],
  },
  {
    id: '18',
    front:
      'How does React ensure consistent behavior across different browsers for events?',
    back: 'By using a synthetic event system that normalizes native browser events.',
    tags: ['react', 'event-handlers'],
  },
  {
    id: '19',
    front: 'Why does JSX feel similar to HTML but behave differently?',
    back: 'Because it is JavaScript under the hood, not real HTML, and follows JavaScript rules.',
    tags: ['react', 'jsx'],
  },
  {
    id: '20',
    front: 'How do Hooks and event handlers typically work together?',
    back: 'Event handlers trigger Hook state updates, which cause React to re-render the component.',
    tags: ['react', 'hooks', 'event-handlers'],
  },
]
