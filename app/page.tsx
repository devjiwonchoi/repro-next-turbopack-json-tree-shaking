import { used } from './json'

export default function Home() {
  return <p>hello world {used.used ? 'used' : 'not used'}</p>
}
