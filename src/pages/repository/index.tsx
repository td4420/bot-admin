// ** MUI Imports
import Grid from '@mui/material/Grid'

// ** Styled Component Import
import ApexChartWrapper from 'src/@core/styles/libs/react-apexcharts'

import { GetServerSideProps } from 'next/types'
import { getAxios } from 'src/fetcher'
import { Repository } from '@prisma/client'
import ListRepository from 'src/components/repository/ListRepository'
import Title from 'src/components/Title'

type Props = {
  repositories: Repository[]
}

export const getServerSideProps: GetServerSideProps<Props> = async context => {
  const config = {
    headers: { Authorization: `Bearer ${context.req.cookies.accessToken}` }
  }

  const {success, data} = await getAxios(`${process.env.NEXT_PUBLIC_API_DOMAIN}/repositories`, config)
  if (!success) {
    return {
      props: {
        repositories: []
      }
    }
  }

  return {
    props: {
      repositories: data as Repository[]
    }
  }
}

const RepositoryTable = ({repositories}: Props) => {
  return (
    <ApexChartWrapper>
      <Title title={'List Repository'}/>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <ListRepository repositories={repositories}/>
        </Grid>
      </Grid>
    </ApexChartWrapper>
  )
}

export default RepositoryTable
