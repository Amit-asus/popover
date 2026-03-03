import Popover from './popover/Popover'

function App() {

  return (
    <>
      <Popover>
        <Popover.Action>
          Open
        </Popover.Action>
        <Popover.Content>
          <p>Content</p>
        </Popover.Content>
      </Popover>
      <h1>hello</h1>
    </>
  )
}

export default App
