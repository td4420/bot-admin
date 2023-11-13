// ** MUI Imports
import Grid from '@mui/material/Grid'

// ** Styled Component Import
import ApexChartWrapper from 'src/@core/styles/libs/react-apexcharts'

import { Repository } from '@prisma/client'
import { GetServerSideProps } from 'next/types'
import { getAxios } from 'src/fetcher'
import RepositoryEditForm from 'src/components/repository/EditForm'
import Title from 'src/components/Title'

type Props = {
  repository: Repository
}

export const getServerSideProps: GetServerSideProps<Props> = async context => {
  const scheduleId = context.query.id

  if (isNaN(Number(scheduleId))) {
    return {
      notFound: true
    }
  }

  const config = {
    headers: { Authorization: `Bearer ${context.req.cookies.accessToken}` }
  }

  const {success, data} = await getAxios(`${process.env.NEXT_PUBLIC_API_DOMAIN}/repositories/${Number(scheduleId)}`, config)
  if (!success || !data) {
    return {
      notFound: true
    }
  }

  return {
    props: {
      repository: JSON.parse(JSON.stringify(data)) as Repository
    }
  }
}

const CreateAndEditPage = ({repository}: Props) => {
  return (
    <ApexChartWrapper>
      <Title title={'Edit Repository'}/>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <RepositoryEditForm repository={repository}/>
        </Grid>
      </Grid>
    </ApexChartWrapper>
  )
}

export default CreateAndEditPage
