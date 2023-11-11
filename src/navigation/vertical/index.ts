// ** Icon imports
import HomeOutline from 'mdi-material-ui/HomeOutline'
import { ClockOutline, SourceRepository } from 'mdi-material-ui'

// ** Type import
import { VerticalNavItemsType } from 'src/@core/layouts/types'
import { REPOSITORY_PAGE, SCHEDULE_PAGE } from 'src/utils/const'

const navigation = (): VerticalNavItemsType => {
  return [
    {
      title: 'Dashboard',
      icon: HomeOutline,
      path: '/'
    },
    {
      sectionTitle: 'Pages'
    },
    {
      title: 'Message schedule',
      icon: ClockOutline,
      path: SCHEDULE_PAGE,
      openInNewTab: false
    },
    {
      title: 'Repository',
      icon: SourceRepository,
      path: REPOSITORY_PAGE,
      openInNewTab: false
    },
  ]
}

export default navigation
