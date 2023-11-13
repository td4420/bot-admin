// ** MUI Imports
import { Button, FormControl, FormLabel, TextField } from '@mui/material'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'

// ** Types Imports
import { Repository } from '@prisma/client'
import { useRouter } from 'next/router'
import { Controller, useForm } from 'react-hook-form'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { postAxios } from 'src/fetcher'
import { REPOSITORY_PAGE } from 'src/utils/const'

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
  repository: Repository
}

const RepositoryEditForm = ({repository}: Props) => {
  const router = useRouter();

  const {
    control,
    handleSubmit
  } = useForm<Repository>({
    mode: 'onBlur',
    defaultValues: repository
  })

  const onSubmit = async (data: Repository) => {
    const postUrl = `${process.env.NEXT_PUBLIC_API_DOMAIN}/repositories/update/${repository.id}`
    const body = {
      token: data.accessToken
    }

    const {success} = await postAxios(postUrl, body)

    if (success) {
      router.push(`${REPOSITORY_PAGE}/${repository.id}`).then(() => {
        toast.success(`Update repository success`)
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
          </FormControl>
          <FormControl fullWidth sx={{ mb: 4 }}>
            <FormLabel component='legend'>
              Access token
            </FormLabel>
            <Controller
              name='accessToken'
              control={control}
              render={({ field }) =>
              <TextField
                {...field}
                rows={3}
                multiline
                type='string'
              />
            }
            />
          </FormControl>
          <Button fullWidth size='large' type='submit' variant='contained' sx={{ mb: 7, mt: 5 }}>
            Save
          </Button>
        </form>
      </Box>
    </Card>
  )
}

export default RepositoryEditForm
