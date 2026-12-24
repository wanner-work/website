// Full reload to the sign-in page, with the current page to come back to.
export default function redirectToLogin() {
  const { pathname, search } = window.location

  if (pathname !== '/admin/login') {
    window.location.assign(
      `/admin/login?redirect=${encodeURIComponent(pathname + search)}`
    )
  }
}
