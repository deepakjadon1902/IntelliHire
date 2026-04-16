import React, { useEffect, useState } from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Edit2, MoreHorizontal, Building2, Calendar, Image } from 'lucide-react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { getInitial } from '@/lib/utils'

const CompaniesTable = () => {
    const { companies, searchCompanyByText } = useSelector(store => store.company);
    const [filterCompany, setFilterCompany] = useState(companies);
    const navigate = useNavigate();
    useEffect(()=>{
        const filteredCompany = companies.length >= 0 && companies.filter((company)=>{
            if(!searchCompanyByText){
                return true
            };
            return company?.name?.toLowerCase().includes(searchCompanyByText.toLowerCase());

        });
        setFilterCompany(filteredCompany);
    },[companies,searchCompanyByText])
    return (
        <div className="rounded-2xl border border-white/10 bg-[#050816]/60 p-2 sm:p-3">
            <Table>
            <TableCaption>Your hiring brands and their public identity</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>
                            <span className="inline-flex items-center gap-2">
                                <Image className="w-4 h-4 text-blue-300" />
                                Logo
                            </span>
                        </TableHead>
                        <TableHead>
                            <span className="inline-flex items-center gap-2">
                                <Building2 className="w-4 h-4 text-blue-300" />
                                Name
                            </span>
                        </TableHead>
                        <TableHead>
                            <span className="inline-flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-blue-300" />
                                Date
                            </span>
                        </TableHead>
                        <TableHead className="text-right">
                            <span className="inline-flex items-center gap-2 justify-end">
                                <MoreHorizontal className="w-4 h-4 text-blue-300" />
                                Action
                            </span>
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {
                        filterCompany?.map((company) => {
                            const companyInitial = getInitial(company?.name)
                            return (
                                <TableRow key={company?._id || company?.id || company?.name} className="hover:bg-transparent">
                                    <TableCell>
                                        <Avatar>
                                            <AvatarImage src={company.logo} alt={company?.name || "company logo"}/>
                                            <AvatarFallback>{companyInitial}</AvatarFallback>
                                        </Avatar>
                                    </TableCell>
                                    <TableCell>{company.name}</TableCell>
                                    <TableCell>{company?.createdAt?.split("T")[0]}</TableCell>
                                    <TableCell className="text-right cursor-pointer">
                                        <Popover>
                                            <PopoverTrigger><MoreHorizontal className="text-slate-200" /></PopoverTrigger>
                                            <PopoverContent className="w-32">
                                                <div onClick={()=> navigate(`/admin/companies/${company._id}`)} className='flex items-center gap-2 w-fit cursor-pointer'>
                                                    <Edit2 className='w-4' />
                                                    <span>Edit</span>
                                                </div>
                                            </PopoverContent>
                                        </Popover>
                                    </TableCell>
                                </TableRow>
                            )
                        })
                    }
                </TableBody>
            </Table>
        </div>
    )
}

export default CompaniesTable
