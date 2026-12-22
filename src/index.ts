import { foldGutter } from '@codemirror/language'
import type { Environment, IInkdropPlugin } from '@inkdropapp/types'
import { CompositeDisposable } from 'event-kit'
import { actions } from 'inkdrop'

import { commands } from './commands'

class InkdropPlugin implements IInkdropPlugin {
  private disposables: CompositeDisposable | null = null
  private foldExtension = [foldGutter()]

  activate(env: Environment) {
    // A disposed CompositeDisposable ignores new disposables, so create a new one each time the
    // plugin is activated.
    this.disposables = new CompositeDisposable(...commands.map(command => command.register(env)))
    env.store.dispatch(actions.mde.addExtension(this.foldExtension))
  }

  deactivate(env: Environment) {
    this.disposables?.dispose()
    this.disposables = null
    env.store.dispatch(actions.mde.removeExtension(this.foldExtension))
  }
}

export default new InkdropPlugin()
