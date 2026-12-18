import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { ARRANGEMENTS, EMPLOYMENT_TYPES, PRIORITIES, STATUSES } from '../../utils/constants.js'
import { inputDate, today } from '../../utils/date.js'

const url = z.string().trim().refine((value) => !value || /^https?:\/\//.test(value), 'Use a full http(s) URL')
const schema = z.object({ company: z.string().trim().min(1, 'Company is required').max(120), jobTitle: z.string().trim().min(1, 'Job title is required').max(160), employmentType: z.string().min(1, 'Select an employment type'), workArrangement: z.string().min(1, 'Select a work arrangement'), applicationDate: z.string().min(1, 'Application date is required'), status: z.string(), priority: z.string(), location: z.string().max(120), source: z.string().max(100), jobUrl: url, companyWebsite: url, recruiterName: z.string().max(100), recruiterEmail: z.string().refine((value) => !value || z.string().email().safeParse(value).success, 'Enter a valid email'), recruiterPhone: z.string().max(32), salaryRange: z.string().max(100), currency: z.string().max(8), followUpDate: z.string(), notes: z.string().max(10000) })
const defaults = { company: '', jobTitle: '', location: '', employmentType: 'Full-time', workArrangement: 'Remote', source: '', applicationDate: today(), jobUrl: '', companyWebsite: '', recruiterName: '', recruiterEmail: '', recruiterPhone: '', salaryRange: '', currency: 'INR', status: 'Applied', priority: 'Medium', notes: '', followUpDate: '' }
const Select = ({ label, options, register, name }) => <label className="field"><span>{label}</span><select {...register(name)}>{options.map((item) => <option key={item}>{item}</option>)}</select></label>
export default function ApplicationForm({ application, onSubmit, onCancel, busy }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({ resolver: zodResolver(schema), defaultValues: defaults })
  useEffect(() => { reset(application ? { ...defaults, ...application, applicationDate: inputDate(application.applicationDate), followUpDate: inputDate(application.followUpDate) } : defaults) }, [application, reset])
  const submit = (values) => onSubmit({ ...values, followUpDate: values.followUpDate || null })
  return <form className="form-grid" onSubmit={handleSubmit(submit)} noValidate>
    <label className="field"><span>Company *</span><input autoFocus {...register('company')} />{errors.company && <small>{errors.company.message}</small>}</label><label className="field"><span>Job title *</span><input {...register('jobTitle')} />{errors.jobTitle && <small>{errors.jobTitle.message}</small>}</label>
    <label className="field"><span>Location</span><input placeholder="Bengaluru, India" {...register('location')} /></label><Select label="Employment type *" options={EMPLOYMENT_TYPES} register={register} name="employmentType" />
    <Select label="Work arrangement *" options={ARRANGEMENTS} register={register} name="workArrangement" /><label className="field"><span>Application date *</span><input type="date" {...register('applicationDate')} />{errors.applicationDate && <small>{errors.applicationDate.message}</small>}</label>
    <Select label="Status" options={STATUSES} register={register} name="status" /><Select label="Priority" options={PRIORITIES} register={register} name="priority" />
    <label className="field"><span>Source</span><input placeholder="LinkedIn, referral…" {...register('source')} /></label><label className="field"><span>Follow-up date</span><input type="date" {...register('followUpDate')} /></label>
    <label className="field"><span>Job posting URL</span><input type="url" placeholder="https://…" {...register('jobUrl')} />{errors.jobUrl && <small>{errors.jobUrl.message}</small>}</label><label className="field"><span>Company website</span><input type="url" placeholder="https://…" {...register('companyWebsite')} />{errors.companyWebsite && <small>{errors.companyWebsite.message}</small>}</label>
    <label className="field"><span>Recruiter name</span><input {...register('recruiterName')} /></label><label className="field"><span>Recruiter email</span><input type="email" {...register('recruiterEmail')} />{errors.recruiterEmail && <small>{errors.recruiterEmail.message}</small>}</label>
    <label className="field"><span>Recruiter phone</span><input {...register('recruiterPhone')} /></label><label className="field"><span>Salary / stipend range</span><input placeholder="e.g. 8–12 LPA" {...register('salaryRange')} /></label><label className="field"><span>Currency</span><input {...register('currency')} /></label>
    <label className="field field-full"><span>Notes</span><textarea rows="4" placeholder="Context, next steps, or your application notes…" {...register('notes')} /></label><div className="form-actions field-full"><button type="button" className="button button-secondary" onClick={onCancel}>Cancel</button><button className="button" disabled={busy}>{busy ? 'Saving…' : application ? 'Save changes' : 'Add application'}</button></div>
  </form>
}
