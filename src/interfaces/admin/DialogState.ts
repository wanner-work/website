// The shell a dialog renders in: a centered modal or a bottom sheet, and
// whether it is an alert (role alertdialog, compact, no close button).
export default interface DialogState {
  mobile: boolean
  alert: boolean
}
