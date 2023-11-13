// ** MUI Imports
import { Chip } from '@mui/material'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'

// ** Types Imports
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import { Conversation } from '@prisma/client'
import { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { ThemeColor } from 'src/@core/layouts/types'
import { postAxios } from 'src/fetcher'

interface StatusObj {
  [key: string]: {
    color: ThemeColor
  }
}

const statusObj: StatusObj = {
  disable: { color: 'error' },
  enable: { color: 'success' }
}

type Props = {
  conversations: Conversation[]
}

const DashboardTable = ({conversations}: Props) => {
  const [rows, setRows] = useState<Conversation[]>(conversations)

  const toggleActive = async (conversationId: string, active: boolean) => {
    const loading = toast.loading('Loading')
    const {success, data} = await postAxios(`${process.env.NEXT_PUBLIC_API_DOMAIN}/conversations/status`, {conversationId, active})
    toast.dismiss(loading)
    if (success) {
      setRows(data as Conversation[])
      toast.success('Update status conversation success.')
    } else {
      toast.error('Can not update status conversation')
    }
  }

  const columns: GridColDef[] = [
    {
      field: 'conversationName',
       headerName: 'Conversation Name',
       headerAlign: 'center',
       align: 'center',
       flex: 0.1
    },
    {
      field: 'conversationId',
      headerAlign: 'center',
      align: 'center',
      headerName: 'Conversation Id',
      flex: 0.3,
    },
    {
      field: 'isGroup',
      headerName: 'Is Group',
      headerAlign: 'center',
      align: 'center',
      flex: 0.1,
    },
    {
      field: 'active',
      headerName: 'Active',
      type: 'number',
      headerAlign: 'center',
      align: 'center',
      renderCell: ({
        row: {
          active, conversationId
        }
      }) => (
        <Chip
          label={active ? 'Enable' : 'Disable'}
          color={statusObj[active ? 'enable' : 'disable'].color}
          sx={{
            height: 24,
            fontSize: '0.75rem',
            textTransform: 'capitalize',
            '& .MuiChip-label': { fontWeight: 500 }
          }}
          onClick={() => toggleActive(conversationId, active)}
        />
      ),
      flex: 0.2,
    },
  ];

  return (
    <Card>
      <ToastContainer />
      <Box sx={{ height: 700, width: '100%' }}>
        <DataGrid
          rows={rows}
          columns={columns}
          disableRowSelectionOnClick
        />
      </Box>
    </Card>
  )
}

export default DashboardTable
