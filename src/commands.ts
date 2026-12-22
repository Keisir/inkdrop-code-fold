import { foldAll, foldCode, toggleFold, unfoldAll, unfoldCode } from '@codemirror/language'
import type { EditorView } from '@codemirror/view'

import { EditorCommand } from './editorCommand'

class FoldCodeAction extends EditorCommand {
  constructor() {
    super('fold-code')
  }

  run(editor: EditorView) {
    return foldCode(editor)
  }
}

class UnfoldCodeAction extends EditorCommand {
  constructor() {
    super('unfold-code')
  }

  run(editor: EditorView) {
    return unfoldCode(editor)
  }
}

class ToggleFoldCodeAction extends EditorCommand {
  constructor() {
    super('toggle-fold')
  }

  run(editor: EditorView) {
    return toggleFold(editor)
  }
}

class FoldAllAction extends EditorCommand {
  constructor() {
    super('fold-all')
  }

  run(editor: EditorView) {
    return foldAll(editor)
  }
}

class UnfoldAllAction extends EditorCommand {
  constructor() {
    super('unfold-all')
  }

  run(editor: EditorView) {
    return unfoldAll(editor)
  }
}

export const commands: EditorCommand[] = [
  new FoldCodeAction(),
  new UnfoldCodeAction(),
  new ToggleFoldCodeAction(),
  new FoldAllAction(),
  new UnfoldAllAction()
]
