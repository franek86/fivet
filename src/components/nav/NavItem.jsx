import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { NavLink } from "react-router";
import styled from "styled-components";
import { ChevronDown, ChevronRight, Crown } from "lucide-react";

import { closeNav } from "../../slices/uiSlice.js";

const planAccess = {
  STARTER: 0,
  STANDARD: 1,
  PREMIUM: 2,
};

const hasAccess = (userPlan, requiredPlan) => {
  if (!requiredPlan) return true;

  return planAccess[userPlan] >= planAccess[requiredPlan];
};

const NavItem = ({ item, badge, plan }) => {
  const [menuPos, setMenuPos] = useState({ top: 0 });
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const dropdownRef = useRef(null);

  const dispatch = useDispatch();

  const hasChildren = !!item.children;

  const locked = !hasAccess(plan, item.requiredPlan);

  console.log(locked);

  const handleOpenDropdownFloat = () => {
    const rect = menuRef.current.getBoundingClientRect();
    setMenuPos({
      top: rect.bottom - 50,
    });
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!menuRef.current?.contains(e.target) && !dropdownRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (hasChildren) {
    return (
      <>
        <NavDropdown ref={menuRef} onClick={() => handleOpenDropdownFloat()}>
          <NavDropdownInner>
            <item.icon size={20} />
            <NavContent>{item.label}</NavContent>
          </NavDropdownInner>

          {open ? (
            <NavDropdownIcon>
              <ChevronRight size={16} />
            </NavDropdownIcon>
          ) : (
            <NavDropdownIcon>
              <ChevronDown size={16} />
            </NavDropdownIcon>
          )}
        </NavDropdown>
        {open && (
          <NavDropdownContent top={menuPos.top} ref={dropdownRef}>
            {item.children.map((child) => (
              <NavList
                key={child.label}
                to={child.href}
                end
                onClick={() => {
                  setOpen(false);
                  dispatch(closeNav());
                }}
              >
                <NavDropdownContentItem>{child.label}</NavDropdownContentItem>
              </NavList>
            ))}
          </NavDropdownContent>
        )}
      </>
    );
  }
  return (
    <NavList to={item.href} onClick={() => dispatch(closeNav())}>
      <item.icon size={20} />
      <NavContent>
        {item.label}
        {badge > 0 && <NavBadge>{badge > 99 ? "99+" : badge}</NavBadge>}
        {locked && (
          <PremiumIcon>
            <Crown size={22} fill='gold' />
          </PremiumIcon>
        )}
      </NavContent>
    </NavList>
  );
};

export default NavItem;

const NavContent = styled.div`
  position: relative;
  display: block;
  font-size: 1.5rem;
  @media screen and (min-width: 640px) {
    display: none;
  }
  @media screen and (min-width: 1024px) {
    display: flex;
    gap: 0.8rem;
  }
`;

const NavList = styled(NavLink)`
  display: flex;
  align-items: center;
  justify-content: start;
  gap: 12px;
  padding: 10px 12px;
  font-size: 14px;
  font-weight: 500;
  border-radius: var(--border-radius-lg);
  color: var(--color-text-muted);

  @media screen and (min-width: 640px) {
    justify-content: center;
  }
  @media screen and (min-width: 1024px) {
    justify-content: start;
  }
  &:hover {
    color: var(--color-text);
    background: var(--color-grey-200);
    font-weight: 600;
  }
  &:active,
  &.active:link,
  &.active:visited {
    color: var(--color-white);
    background: var(--color-accent);
    font-weight: 600;
  }
`;

const NavDropdown = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  gap: 12px;
  padding: 10px 12px;
  font-size: 14px;
  cursor: pointer;
  border-radius: var(--border-radius-lg);
  color: var(--color-text-muted);

  &:hover {
    color: var(--color-text);
    background: var(--color-grey-200);
    color: var(--color-text);
  }

  @media screen and (min-width: 640px) {
    justify-content: center;
  }
  @media screen and (min-width: 1024px) {
    justify-content: space-between;
  }
`;
const NavDropdownInner = styled.div`
  display: flex;
  gap: 10px;
`;

const NavDropdownContent = styled.div`
  display: flex;
  flex-direction: column;
  z-index: 1000;
  margin-left: 3.2rem;

  @media screen and (min-width: 640px) and (max-width: 1024px) {
    background: var(--color-white);
    box-shadow: var(--shadow-md);
    border-radius: var(--border-radius-lg);
    position: absolute;
    top: ${({ top }) => top}px;
    left: 100%;
    margin-left: 0;
    min-width: 180px;
  }
`;

const NavDropdownContentItem = styled(NavContent)`
  @media screen and (min-width: 640px) {
    display: block;
  }
`;

const NavDropdownIcon = styled.div`
  display: flex;
  @media screen and (min-width: 640px) {
    display: none;
  }
  @media screen and (min-width: 1024px) {
    display: flex;
  }
`;

const NavBadge = styled.span`
  position: absolute;
  top: -1rem;
  right: -2rem;
  width: 2rem;
  height: 2rem;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background-color: var(--color-danger-600);
  color: var(--color-white);
`;

const PremiumIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: auto;
  flex-shrink: 0;
`;
