import used from './used.json'
// imported, but not used
import unUsed from './un-used.json'

export default function Home() {
  return <p>hello world {used.used ? 'used' : 'not used'}</p>
}
