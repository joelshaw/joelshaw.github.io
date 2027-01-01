import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Airplane } from '@styled-icons/ionicons-outline/Airplane';


const StyledIntro = styled.div`
    display: flex;
    flex-direction: column;
    height: inherit;
    justify-content: center;
    position: absolute;
    left: 15%;

    @media (max-width: 768px) {
        left: 1.5rem;
        right: 1.5rem;
    }
`;

const StyledHeadline = styled.h1`
    font-size: .5em;
    line-height: 5em;
    text-transform: uppercase;
    letter-spacing: 0.15em;

    &::after {
        content: '';
        display: block;
        width: 35px;
        border-bottom: 1px solid currentColor;
    }
`;

const StyledSubheadline = styled.h2`
    font-size: 1.25em;
    margin-bottom: 0.5em;
`;

const ROLES = ['Head of UI.', 'Photographer.', 'Speaker.', 'Disability Advocate.', 'Entrepreneur.'];

const HOLD_SECONDS = 2;
const SCROLL_SECONDS = 0.5;
const STEP_SECONDS = HOLD_SECONDS + SCROLL_SECONDS;
const CYCLE_SECONDS = STEP_SECONDS * ROLES.length;

// The list holds ROLES plus a repeat of the first, so each step moves one item
// (--item-h, set on RoleWindow so it can change per breakpoint). Keyframes are built from ROLES.length,
// so adding or removing roles needs no other changes.
const buildScrollFrames = () => {
    const n = ROLES.length;
    const stepPct = 100 / n;
    const holdPct = (HOLD_SECONDS / STEP_SECONDS) * stepPct;
        const round = (v) => Number(v.toFixed(4));
    const frames = [];
    for (let i = 0; i < n; i++) {
        const y = `calc(var(--item-h) * ${-i})`;
        frames.push(`${round(i * stepPct)}%, ${round(i * stepPct + holdPct)}% { transform: translateY(${y}); }`);
    }
    frames.push(`100% { transform: translateY(calc(var(--item-h) * ${-n})); }`);
    return frames.join('\n');
};

const scrollRoles = keyframes`${buildScrollFrames()}`;

const VisuallyHidden = styled.span`
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;

    @media (prefers-reduced-motion: reduce) {
        position: static;
        width: auto;
        height: auto;
        overflow: visible;
        clip: auto;
        white-space: normal;
    }
`;

const PrefixText = 'A Nashville, TN based';

const SubheadlineRow = styled.span`
    display: flex;
    align-items: flex-start;
    gap: 0.3em;
    font-size: 2rem;

    @media (max-width: 768px) {
        font-size: 1.5rem;
    }

    @media (max-width: 480px) {
        flex-direction: column;
        gap: 0;
        font-size: 1.25rem;
    }
`;

const Prefix = styled.span`
    line-height: 2.5em;
    white-space: nowrap;

    @media (max-width: 480px) {
        line-height: 1.5em;
    }

    @media (prefers-reduced-motion: reduce) {
        display: none;
    }
`;

const RoleWindow = styled.span`
    --item-h: 2.5em;
    display: block;
    flex-shrink: 0;
    height: var(--item-h);
    overflow: hidden;

    @media (max-width: 480px) {
        --item-h: 1.5em;
    }

    @media (prefers-reduced-motion: reduce) {
        display: none;
    }
`;

const RoleList = styled.span`
    display: block;
    animation: ${scrollRoles} ${CYCLE_SECONDS}s ease-in-out infinite;
`;

const RoleItem = styled.span`
    display: block;
    height: var(--item-h);
    line-height: var(--item-h);
`;

const LocationArrow = styled(Airplane)`
    font-size: 0.2em;
    width: 30px;
    padding: 0 2em;
`;

const Introduction = () => {
    return(
        <StyledIntro>
            <StyledHeadline>
                <h1>Who is Joel Shaw?</h1>
            </StyledHeadline>
            <StyledSubheadline>
                <VisuallyHidden>{`${PrefixText} ${ROLES.join(' ')}`}</VisuallyHidden>
                <SubheadlineRow aria-hidden="true">
                    <Prefix>{PrefixText}</Prefix>
                    <RoleWindow>
                        <RoleList>
                            {[...ROLES, ROLES[0]].map((role, i) => (
                                <RoleItem key={i}>{role}</RoleItem>
                            ))}
                        </RoleList>
                    </RoleWindow>
                </SubheadlineRow>
            </StyledSubheadline>
        </StyledIntro>
    );
}

export default Introduction;