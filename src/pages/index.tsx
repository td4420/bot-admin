// ** MUI Imports
import Grid from '@mui/material/Grid'

// ** Styled Component Import
import ApexChartWrapper from 'src/@core/styles/libs/react-apexcharts'

// ** Demo Components Imports
import Table from 'src/components/dashboard/Table'
import { GetServerSideProps } from 'next/types'
import { getAxios } from 'src/fetcher'
import { Conversation } from '@prisma/client'
import Title from 'src/components/Title'

type Props = {
  conversations: Conversation[]
}

export const getServerSideProps: GetServerSideProps<Props> = async context => {
  const config = {
    headers: { Authorization: `Bearer ${context.req.cookies.accessToken}` }
  }

  const {success, data} = await getAxios(`${process.env.NEXT_PUBLIC_API_DOMAIN}/conversations`, config)
  if (!success) {
    return {
      props: {
        conversations: []
      }
    }
  }

  return {
    props: {
      conversations: data as Conversation[]
    }
  }
}

const Dashboard = ({conversations}: Props) => {

  return (
    <ApexChartWrapper>
      <Title title={'List Repository'}/>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <Table conversations={conversations}/>
        </Grid>
      </Grid>
    </ApexChartWrapper>
  )
}

export default Dashboard
