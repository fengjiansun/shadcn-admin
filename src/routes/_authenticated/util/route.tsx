import { Route } from '@tanstack/react-router'
import { authenticatedRoute } from '../route'
import RegexTester from './regex-tester'

export const utilRoute = new Route({
  getParentRoute: () => authenticatedRoute,
  path: 'util',
  children: [
    new Route({
      path: 'regex-tester',
      component: RegexTester,
    }),
  ],
})