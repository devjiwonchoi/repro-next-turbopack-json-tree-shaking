import { used } from './json.mjs'

export default function Home() {
  return <p>hello world {used.used ? 'used' : 'not used'}</p>
}
