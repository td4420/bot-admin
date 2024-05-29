// ** MUI Imports
import Grid from '@mui/material/Grid'

// ** Styled Component Import
import ApexChartWrapper from 'src/@core/styles/libs/react-apexcharts'

import { GetServerSideProps } from 'next/types'
import { getAxios } from 'src/fetcher'
import { Schedule } from '@prisma/client'
import ListSchedule from 'src/components/schedule/ListSchedule'
import { Box, Button } from '@mui/material'
import { useRouter } from 'next/router'
import { SCHEDULE_PAGE } from 'src/utils/const'
import Title from 'src/components/Title'

type Props = {
  schedules: Schedule[]
}

export const getServerSideProps: GetServerSideProps<Props> = async context => {
  const config = {
    headers: { Authorization: `Bearer ${context.req.cookies.accessToken}` }
  }

  const { success, data } = await getAxios(`${process.env.NEXT_PUBLIC_API_DOMAIN}/crons`, config)
  if (!success) {
    return {
      props: {
        schedules: []
      }
    }
  }

  return {
    props: {
      schedules: data as Schedule[]
    }
  }
}

const ScheduleTable = ({ schedules }: Props) => {
  const router = useRouter()
  const handleClick = () => {
    router.push(`${SCHEDULE_PAGE}/new`)
  }

  return (
    <ApexChartWrapper>
      <Title title={'List Schedule'} />
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <Box mb={5} display={'flex'} justifyContent={'flex-end'}>
            <Button onClick={handleClick} variant='contained'>
              Create new schedule
            </Button>
          </Box>
          <ListSchedule schedules={schedules} />
        </Grid>
      </Grid>
    </ApexChartWrapper>
  )
}

export default ScheduleTable
