# screens

Complex page-level components composed of smaller pieces from `components/`.

Each screen owns the layout and data-fetching wiring for a route (e.g.
`DashboardScreen`, `EditorScreen`). Routes in `src/app/(routes)` should
simply import and render the matching screen.
