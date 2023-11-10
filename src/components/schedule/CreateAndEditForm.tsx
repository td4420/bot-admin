// ** MUI Imports
import { Autocomplete, Button, FormControl, FormHelperText, FormLabel, Switch, TextField } from '@mui/material'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'

// ** Types Imports
import { Controller, useForm } from 'react-hook-form'
import { ToastContainer, toast } from 'react-toastify'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { Conversation, Schedule } from '@prisma/client'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { postAxios } from 'src/fetcher'
import { useRouter } from 'next/router'
import { SCHEDULE_PAGE } from 'src/utils/const'
import dayjs from 'dayjs'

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
  const schema = yup.object().shape({
    conversationId: yup.number().required("This is required field"),
    content: yup.string().required("This is required field"),
    isRunOneTime: yup.boolean().default(false),
    isActive: yup.boolean().default(true),
    minutes: yup.array().of(yup.number().required("This is required field")).nullable(),
    hours: yup.array().of(yup.number().required("This is required field")).nullable(),
    dayOfMonths: yup.array().of(yup.number().required("This is required field")).nullable(),
    months: yup.array().of(yup.number().required("This is required field")).nullable(),
    dayOfWeeks: yup.array().of(yup.number().required("This is required field")).nullable()
  })

  console.log(schedule)

  const router = useRouter();

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<CustomScheduleType>({
    mode: 'onBlur',
    resolver: yupResolver(schema),
    defaultValues: schedule
  })

  const isRunOneTimeWatch = watch('isRunOneTime');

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

  console.log(errors)

  return (
    <Card>
      <ToastContainer />
      <Box m={5}>
        <form noValidate autoComplete='off' onSubmit={handleSubmit(data => onSubmit(data))}>
          <FormControl fullWidth sx={{ mb: 4 }}>
            <Box display="flex" flexDirection={"row"} alignItems={"center"}>
            <FormLabel component='legend' error={Boolean(errors.isActive)}>
                Is Active
              </FormLabel>
              <Controller
                name='isActive'
                control={control}
                render={({ field }) => <Switch {...field} defaultChecked={schedule?.isActive ?? true} />}
              />
              {errors.isActive && (
                <FormHelperText sx={{ color: 'error.main' }}>{errors.isActive?.message}</FormHelperText>
              )}
            </Box>
          </FormControl>
          <FormControl fullWidth sx={{ mb: 4 }}>
            <FormLabel component='legend' error={Boolean(errors.conversationId)}>
              Conversation
            </FormLabel>
            <Controller
              name='conversationId'
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <Autocomplete
                  {...field}
                  disablePortal
                  onChange={(e, data) => field.onChange(data)}
                  fullWidth
                  options={conversations.map(conversation => conversation.id)}
                  getOptionLabel={option => conversations.find(conversation => conversation.id === option)?.conversationName ?? ''}
                  renderInput={params => {
                    return (
                      <TextField
                        variant='outlined'
                        {...params}
                        type='text'
                        InputLabelProps={{ ...params.InputLabelProps, children: undefined }}
                      />
                    )
                  }}
                />
              )}
            />
            {errors.conversationId && <FormHelperText error>{errors.conversationId.message}</FormHelperText>}
          </FormControl>
          <FormControl fullWidth sx={{ mb: 4 }}>
            <Box display="flex" flexDirection={"row"} alignItems={"center"}>
              <FormLabel component='legend' error={Boolean(errors.isRunOneTime)}>
                Is Run One Time
              </FormLabel>
              <Controller
                name='isRunOneTime'
                control={control}
                render={({ field }) => <Switch {...field} defaultChecked={schedule?.isRunOneTime ?? false}/>}
              />
              {errors.isRunOneTime && (
                <FormHelperText sx={{ color: 'error.main' }}>{errors.isRunOneTime?.message}</FormHelperText>
              )}
            </Box>
          </FormControl>
          <FormControl fullWidth sx={{ mb: 4 }}>
            <FormLabel component='legend' error={Boolean(errors.content)}>
              Content
            </FormLabel>
            <Controller
              name='content'
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  rows={4}
                  multiline
                  type='string'
                  error={Boolean(errors.content)}
                />
              )}
            />
          </FormControl>
          {
            isRunOneTimeWatch ? (
              <Box>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DateTimePicker defaultValue={schedule?.oneTimeDate ? dayjs(new Date(schedule?.oneTimeDate)) : undefined} label="Time To Execute"  onChange={(newValue: any) => {
                    if (newValue) {
                      setValue('oneTimeDate', new Date(newValue.$d))
                    } else {
                      setValue('oneTimeDate', undefined)
                    }
                  }}/>
                </LocalizationProvider>
              </Box>
            ) : (
              <Box>
                <FormControl fullWidth sx={{ mb: 4 }}>
                  <FormLabel component='legend' error={Boolean(errors.minutes)}>
                    List minutes
                  </FormLabel>
                  <Controller
                    name='minutes'
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        onBlur={event => handleData('minutes', event.target.value)}
                        type='string'
                        error={Boolean(errors.minutes)}
                      />
                    )}
                  />
                </FormControl>
                <FormControl fullWidth sx={{ mb: 4 }}>
                  <FormLabel component='legend' error={Boolean(errors.hours)}>
                    List hours
                  </FormLabel>
                  <Controller
                    name='hours'
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        onBlur={event => handleData('hours', event.target.value)}
                        type='string'
                        error={Boolean(errors.hours)}
                      />
                    )}
                  />
                </FormControl>
                <FormControl fullWidth sx={{ mb: 4 }}>
                  <FormLabel component='legend' error={Boolean(errors.dayOfMonths)}>
                    List Day Of Months
                  </FormLabel>
                  <Controller
                    name='dayOfMonths'
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        onBlur={event => handleData('dayOfMonths', event.target.value)}
                        type='string'
                        error={Boolean(errors.hours)}
                      />
                    )}
                  />
                </FormControl>
                <FormControl fullWidth sx={{ mb: 4 }}>
                  <FormLabel component='legend' error={Boolean(errors.months)}>
                    List Months
                  </FormLabel>
                  <Controller
                    name='months'
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        onBlur={event => handleData('months', event.target.value)}
                        type='string'
                        error={Boolean(errors.hours)}
                      />
                    )}
                  />
                </FormControl>
                <FormControl fullWidth sx={{ mb: 4 }}>
                  <FormLabel component='legend' error={Boolean(errors.dayOfWeeks)}>
                    List Day Of Weeks
                  </FormLabel>
                  <Controller
                    name='dayOfWeeks'
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        onBlur={event => handleData('dayOfWeeks', event.target.value)}
                        type='string'
                        error={Boolean(errors.hours)}
                      />
                    )}
                  />
                </FormControl>
              </Box>
            )
          }
          <Button fullWidth size='large' type='submit' variant='contained' sx={{ mb: 7, mt: 5 }}>
            Login
          </Button>
        </form>
      </Box>
    </Card>
  )
}

export default CreateAndEditForm
