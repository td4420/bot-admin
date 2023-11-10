// ** MUI Imports
import { Chip, Link, Typography } from '@mui/material'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'

// ** Types Imports
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import { Conversation, Schedule } from '@prisma/client'
import { ToastContainer } from 'react-toastify'
import { ThemeColor } from 'src/@core/layouts/types'
import { SCHEDULE_PAGE } from 'src/utils/const'

type Props = {
  schedules: Schedule[]
}

interface StatusObj {
  [key: string]: {
    color: ThemeColor
  }
}

const statusObj: StatusObj = {
  disable: { color: 'error' },
  enable: { color: 'success' }
}

const ListSchedule = ({schedules}: Props) => {
  console.log(schedules)
  const columns: GridColDef[] = [
    {
      field: 'id',
      headerName: 'ID',
      headerAlign: 'center',
      align: 'center',
      renderCell: ({ value }) => (
        <Typography sx={{ color: 'text.primary' }}>
          <Link href={`${SCHEDULE_PAGE}/${value}`}>{`${value}`}</Link>
        </Typography>
      ),
      flex: 0.1
    },
    {
      field: 'conversation',
      headerAlign: 'center',
      align: 'center',
      headerName: 'Conversation',
      renderCell: ({row}) => {
        const conversation: Conversation = row.conversation

        return conversation.conversationName
      },
      flex: 0.3,
    },
    {
      field: 'status',
      headerAlign: 'center',
      align: 'center',
      headerName: 'Status',
      renderCell: ({row}) => {
        const isActive: boolean = row.isActive

        return (
          <Chip
            label={isActive ? 'Enable' : 'Disable'}
            color={statusObj[isActive ? 'enable' : 'disable'].color}
            sx={{
              height: 24,
              fontSize: '0.75rem',
              textTransform: 'capitalize',
              '& .MuiChip-label': { fontWeight: 500 }
            }}
          />
        )
      },
      flex: 0.1,
    }
  ];

  return (
    <Card>
      <ToastContainer />
      <Box sx={{ height: 700, width: '100%' }}>
        <DataGrid
          rows={schedules}
          columns={columns}
          disableRowSelectionOnClick
        />
      </Box>
    </Card>
  )
}

export default ListSchedule
