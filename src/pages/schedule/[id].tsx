// ** MUI Imports
import Grid from '@mui/material/Grid'

// ** Styled Component Import
import ApexChartWrapper from 'src/@core/styles/libs/react-apexcharts'

import { GetServerSideProps } from 'next/types'
import { getAxios } from 'src/fetcher'
import CreateAndEditForm, { CustomScheduleType } from 'src/components/schedule/CreateAndEditForm'
import { Conversation } from '@prisma/client'
import Title from 'src/components/Title'

type Props = {
  schedule?: CustomScheduleType | null
  conversations: Conversation[]
}

export const getServerSideProps: GetServerSideProps<Props> = async context => {
  const scheduleId = context.query.id
  const config = {
    headers: { Authorization: `Bearer ${context.req.cookies.accessToken}` }
  }

  const {success: conversationSuccess, data: conversationData} = await getAxios(`${process.env.NEXT_PUBLIC_API_DOMAIN}/conversations`, config)

  if (scheduleId == 'new') {
    return {
      props: {
        schedule: null,
        conversations: conversationSuccess ? conversationData as Conversation[] : []
      }
    }
  }

  if (isNaN(Number(scheduleId))) {
    return {
      notFound: true
    }
  }

  const {success, data} = await getAxios(`${process.env.NEXT_PUBLIC_API_DOMAIN}/crons/${Number(scheduleId)}`, config)
  if (!success) {
    return {
      notFound: true
    }
  }

  return {
    props: {
      schedule: data ? (JSON.parse(JSON.stringify(data)) as CustomScheduleType) : undefined,
      conversations: conversationSuccess ? conversationData as Conversation[] : []
    }
  }
}

const CreateAndEditPage = ({schedule, conversations}: Props) => {
  return (
    <ApexChartWrapper>
      <Title title={`${schedule ? 'Edit' : 'Create'} Schedule`}/>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <CreateAndEditForm schedule={schedule ?? undefined} conversations={conversations}/>
        </Grid>
      </Grid>
    </ApexChartWrapper>
  )
}

export default CreateAndEditPage
