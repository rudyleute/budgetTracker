import PillButtons from '../simple/PillButtons.jsx';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {
    faArrowDownWideShort,
    faBroom,
    faFileCirclePlus,
    faMoneyBillTransfer,
    faPause, faPlay
} from '@fortawesome/free-solid-svg-icons';
import Select, {SelectOption} from '../simple/Select.jsx';
import IconButton from '../simple/IconButton.jsx';
import Input from '../simple/Input.jsx';
import React, {useCallback, useMemo, useRef} from 'react';
import LoansForm from '../loans/LoansForm.jsx';
import {useModal} from '../../context/ModalProvider.jsx';
import {useLoans} from '../../context/LoansProvider.jsx';
import {onFormSubmit, SubmitWithoutId} from '../../helpers/utils.js';
import {CounterpartyGetClient, PagEntityGet} from "../../types/components/mappings";
import {FormRef} from "../../types/basic";
import {LoanTypes, PriorityTypes} from "@app/shared";

interface CounterpartyFiltersProps {
    counterparty: CounterpartyGetClient;
}
const CounterpartyFilters = ({counterparty}: CounterpartyFiltersProps) => {
    const {updateLoansQueryParams, resetLoansQueryParams, priorities, types, loansQueryParams, addLoan} = useLoans();
    const {showModal, hideModal} = useModal();
    const formRef = useRef<FormRef>(null);

    const priorityOptions: SelectOption<PriorityTypes>[] = useMemo(
        () => priorities.filter(priority => priority !== loansQueryParams.priority).map((priority, ind) => ({
            label: priority,
            id: String(ind)
        })),
        [loansQueryParams.priority, priorities]
    );

    const typeOptions: SelectOption<LoanTypes>[] = useMemo(
        () => types.filter(type => type !== loansQueryParams.type).map((type, ind) => ({label: type, id: String(ind)})),
        [loansQueryParams.type, types]
    );

    const onLoanCreate = useCallback(
        async () => onFormSubmit<PagEntityGet<'loan'>>(
            formRef.current?.getData,
            addLoan as SubmitWithoutId<PagEntityGet<'loan'>>,
            hideModal), [addLoan, hideModal]
    );

    const handleCreation = useCallback(() => {
        showModal({
            title: "New loan",
            content: <LoansForm onSubmit={onLoanCreate} ref={formRef} counterparty={counterparty}/>,
            saveFunc: onLoanCreate,
            hideOnSave: false
        })
    }, [counterparty, onLoanCreate, showModal]);

    return (
        <div
            className={"grid gap-2.5 filters-4-grid items-end animate-fade-in"}>
            <PillButtons className={"filters-4-btns h-full"} buttons={[
                {content: <FontAwesomeIcon icon={faFileCirclePlus}/>, title: "Add a loan", onClick: handleCreation},
                {
                    content: <FontAwesomeIcon icon={faBroom}/>,
                    title: "Reset all filters",
                    onClick: () => resetLoansQueryParams([], "counterparty")
                }
            ]}/>

            <Select
                className={"field-row filters-4-1"}
                lClassName={"!text-black"}
                label={<IconButton title={"Reset priority"} onClick={() => resetLoansQueryParams(["priority"])}
                                   icon={faArrowDownWideShort}/>}
                onOptionClick={({label}) => updateLoansQueryParams({priority: label})}
                options={priorityOptions}
                value={loansQueryParams.priority || "--Select priority--"}
            />

            <Input
                label={<IconButton title={"Reset upper date boundary"} onClick={() => resetLoansQueryParams(["to"])}
                                   icon={faPause}/>}
                lClassName={"!text-black"}
                wClassName={"field-row filters-4-2"}
                className={"min-h-full"}
                name={"to"}
                type={"date"}
                value={loansQueryParams.to}
                id={"to"}
                onChange={(e) => updateLoansQueryParams({to: e.target.value})}
            />

            <Select
                lClassName={"!text-black"}
                className={"field-row filters-4-3"}
                label={<IconButton title={"Reset type"} onClick={() => resetLoansQueryParams(["type"])}
                                   icon={faMoneyBillTransfer}/>}
                onOptionClick={({label}) => updateLoansQueryParams({type: label})}
                options={typeOptions}
                value={loansQueryParams.type || "--Select type--"}
            />

            <Input
                label={<IconButton title={"Reset lower date boundary"} onClick={() => resetLoansQueryParams(["from"])}
                                   icon={faPlay}/>}
                lClassName={"!text-black"}
                wClassName={"field-row filters-4-4"}
                className={"min-h-full"}
                name={"from"}
                type={"date"}
                id={"for"}
                value={loansQueryParams.from}
                onChange={(e) => updateLoansQueryParams({from: e.target.value})}
            />
        </div>
    )
}

export default React.memo(CounterpartyFilters);