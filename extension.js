import { Extension, gettext as _ } from 'resource:///org/gnome/shell/extensions/extension.js'
import * as Main from 'resource:///org/gnome/shell/ui/main.js'

import { FuzzyTime } from './lib/fuzzyTime.js'

export default class FuzzyClockExtension extends Extension {
  constructor (metadata) {
    super(metadata)

    this.clockLabel = null
    this.originalText = null
    this.signalId = null
  }

  enable () {
    console.log(`Enabling ${this.metadata.uuid}.`)
    this.clockLabel = this._clockLabel()
    this.signalId = this.clockLabel.connect('notify::text', () => this.setText())
    this.setText()
  }

  disable () {
    console.log(`Disabling ${this.metadata.uuid}.`)

    if (this.signalId !== null) {
      this.clockLabel.disconnect(this.signalId)
      this.signalId = null
    }

    if (this.originalText !== null) {
      this.clockLabel.set_text(this.originalText)
      this.originalText = null
    }

    this.clockLabel = null
  }

  setText () {
    const currentText = this.clockLabel.get_text()
    const fuzzyTime = new FuzzyTime(_).toString()
    if (fuzzyTime === currentText) {
      return
    }

    console.log('Updating fuzzy time.')
    this.originalText = currentText
    this.clockLabel.set_text(fuzzyTime)
  }

  _clockLabel () {
    const statusArea = Main.panel.statusArea
    return statusArea.dateMenu.label_actor
  }
}
