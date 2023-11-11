// ** MUI Imports
import { Button, FormControl, FormLabel, TextField } from '@mui/material'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'

// ** Types Imports
import { Conversation, Repository, Schedule } from '@prisma/client'
import { useRouter } from 'next/router'
import { Controller, useForm } from 'react-hook-form'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { postAxios } from 'src/fetcher'
import { SCHEDULE_PAGE } from 'src/utils/const'

export type CustomScheduleType = {
  id?: number,
  conversationId: number,
  content: string,
  isRunOneTime: boolean,
  isActive: boolean,
  minutes?: number[] | null,
  hours?: number[] | null,
  dayOfMonths?: number[] | null,
  months?: number[] | null,
  dayOfWeeks?: number[] | null
  oneTimeDate?: Date | null
}

type Props = {
  schedule?: CustomScheduleType,
  conversations: Conversation[]
}

const CreateAndEditForm = ({schedule, conversations}: Props) => {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    setValue
  } = useForm<Repository>({
    mode: 'onBlur',
    defaultValues: schedule
  })

  const handleData = (field: any, value: string) => {
    if (!value) {
      setValue(field, [])
    } else {
      setValue(field, value.split(',').map(Number).filter(item => !isNaN(item)))
    }
  }

  const handleDataSubmit = (data: CustomScheduleType) => {
    return {
      ...data,
      isActive: data.isActive ? data.isActive : undefined,
      minutes: data.minutes ? data.minutes : undefined,
      hours: data.hours ? data.hours : undefined,
      dayOfMonths: data.dayOfMonths ? data.dayOfMonths : undefined,
      months: data.months ? data.months : undefined,
      dayOfWeeks: data.dayOfWeeks ? data.dayOfWeeks : undefined
    }
  }

  const onSubmit = async (data: CustomScheduleType) => {
    const isUpdate = !!schedule
    const postUrl = isUpdate ? `${process.env.NEXT_PUBLIC_API_DOMAIN}/crons/update` : `${process.env.NEXT_PUBLIC_API_DOMAIN}/crons/create`

    const body = isUpdate ? {
      id: schedule.id,
      data: {
        ...handleDataSubmit(data)
      }
    } : {
      data: {
        ...handleDataSubmit(data)
      }
    }
    const {success, data: result} = await postAxios(postUrl, body)
      if (success) {
        router.push(`${SCHEDULE_PAGE}/${(result as Schedule).id}`).then(() => {
          toast.success(`${isUpdate ? 'Update' : 'Create'} new schedule success`)
        })
      } else {
        toast.error('Something wrong')
      }
  }

  return (
    <Card>
      <ToastContainer />
      <Box m={5}>
        <form noValidate autoComplete='off' onSubmit={handleSubmit(data => onSubmit(data))}>
          <FormControl fullWidth sx={{ mb: 4 }}>
            <Box display="flex" flexDirection={"row"} alignItems={"center"}>
              <FormLabel component='legend'>
                Repository full name
              </FormLabel>
              <Controller
                name='fullName'
                control={control}
                render={({ field }) =>
                <TextField
                  {...field}
                  type='string'
                  disabled
                />
              }
              />
            </Box>
          </FormControl>
          <FormControl fullWidth sx={{ mb: 4 }}>
            <Box display="flex" flexDirection={"row"} alignItems={"center"}>
              <FormLabel component='legend'>
                Access token
              </FormLabel>
              <Controller
                name='accessToken'
                control={control}
                render={({ field }) =>
                <TextField
                  {...field}
                  type='string'
                  disabled
                />
              }
              />
            </Box>
          </FormControl>
          <Button fullWidth size='large' type='submit' variant='contained' sx={{ mb: 7, mt: 5 }}>
            Save
          </Button>
        </form>
      </Box>
    </Card>
  )
}

export default CreateAndEditForm
