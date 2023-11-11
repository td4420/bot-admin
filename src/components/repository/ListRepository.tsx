// ** MUI Imports
import { Link, Typography } from '@mui/material'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'

// ** Types Imports
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import { Repository } from '@prisma/client'
import { ToastContainer } from 'react-toastify'
import { REPOSITORY_PAGE } from 'src/utils/const'

type Props = {
  repositories: Repository[]
}

const ListRepository = ({repositories}: Props) => {
  const columns: GridColDef[] = [
    {
      field: 'id',
      headerName: 'ID',
      headerAlign: 'center',
      align: 'center',
      renderCell: ({ value }) => (
        <Typography sx={{ color: 'text.primary' }}>
          <Link href={`${REPOSITORY_PAGE}/${value}`}>{`${value}`}</Link>
        </Typography>
      ),
      flex: 0.1
    },
    {
      field: 'fullName',
      headerAlign: 'center',
      align: 'center',
      headerName: 'Repository Full Name',
      flex: 0.3,
    },
    {
      field: 'accessToken',
      headerAlign: 'center',
      align: 'center',
      headerName: 'Access Token',
      flex: 0.3,
    },
  ];

  return (
    <Card>
      <ToastContainer />
      <Box sx={{ height: 700, width: '100%' }}>
        <DataGrid
          rows={repositories}
          columns={columns}
          disableRowSelectionOnClick
        />
      </Box>
    </Card>
  )
}

export default ListRepository
